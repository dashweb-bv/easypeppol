import { setTimeout as sleep } from 'node:timers/promises';
import { ApiError } from './generated/api-error.js';
import { EasyPeppol as Api } from './generated/client.js';
import type { ClientOptions } from './generated/http.js';
import type {
  PeppolInvoiceResponseData,
  SendInvoiceParams,
} from './generated/types.js';

export type SendAndWaitParams = SendInvoiceParams & {
  /** Your own value for this invoice, which makes it safe to call this again. */
  idempotencyKey: string;
  /**
   * How long to wait at most, in milliseconds, from the moment that the API
   * accepted the invoice: a minute by default.
   */
  timeoutMs?: number;
};

export interface SendAndWaitResponse {
  data: {
    submissionId: string;
    /** `sending` when the time was up before it was known. */
    status: 'sent' | PeppolInvoiceResponseData['status'];
    errorMessage?: string;
  };
}

const FIRST_PAUSE_MS = 1000;
const LONGEST_PAUSE_MS = 5000;
const LONGEST_CHECK_MS = 30_000;

/** The API with one API key. Use it on a server only. */
export class EasyPeppol extends Api {
  readonly #options: ClientOptions;

  constructor(options: ClientOptions) {
    super(options);
    this.#options = options;
  }

  /**
   * Send one invoice or credit note and wait until it is sent
   *
   * **It does not wait until the recipient has the invoice.** That can take a while: often less than a minute, but sometimes several minutes. Use a [webhook](https://www.budgetinvoice.com/developers/webhooks) or `getStatus` to hear whether it was delivered.
   *
   * It sends the invoice as `sendInvoice` does, from its `details` or from your own UBL in `xml`, and then requests the status every few seconds, so the API key needs the permission for both.
   *
   * - `sent`: the network accepted the invoice and is delivering it, which can still fail.
   * - `failed`: the invoice was refused. This throws no error, so check the status. `errorMessage` says what went wrong.
   * - `unconfirmed`: the network gave no answer. The invoice may have been sent, so ask the recipient before you send it again.
   * - `sending`: the time was up before it was known. The API goes on with the invoice, so do not send it again with another key. Call this again with the same `idempotencyKey` to wait longer.
   * - `delivered`: the recipient already has it, for example when you repeat a call.
   * - An error with a `submissionId` means that the API already has the invoice, so do not send it again with another key. You get one when the API key does not have the permission to request the status.
   */
  async sendAndWait({
    timeoutMs = 60_000,
    ...invoice
  }: SendAndWaitParams): Promise<SendAndWaitResponse> {
    // Mistakes have to show before the invoice is sent.
    if (!invoice.idempotencyKey) {
      throw new TypeError('idempotencyKey is missing');
    }
    if (!Number.isFinite(timeoutMs)) {
      throw new TypeError('timeoutMs is not a number');
    }
    let end = Infinity;
    const { fetch = globalThis.fetch } = this.#options;
    const checks = new Api({
      ...this.#options,
      // The loop below repeats, so that the time limit counts for that too.
      maxRetries: 0,
      fetch: (url, init) => {
        const left = Math.max(0, Math.ceil(end - Date.now()));
        const signal = AbortSignal.timeout(Math.min(left, LONGEST_CHECK_MS));
        return fetch(url, { ...init, signal });
      },
    });

    const { data } = await this.sendInvoice(invoice);
    const { submissionId } = data;
    let { status, errorMessage }: SendAndWaitResponse['data'] = data;
    end = Date.now() + timeoutMs;
    let pause = FIRST_PAUSE_MS;
    while (status === 'sending' && Date.now() + pause < end) {
      await sleep(pause);
      pause = Math.min(pause + 1000, LONGEST_PAUSE_MS);
      try {
        const { data: now } = await checks.getStatus({ submissionId });
        // Only an invoice from a PDF has the other statuses.
        status = now.sent ? 'sent' : (now.status as typeof data.status);
        errorMessage = now.errorMessage;
      } catch (error) {
        // Anything else can be over at the next check.
        if (!(error instanceof ApiError)) continue;
        if (error.status < 500 && error.status !== 429) {
          throw Object.assign(error, { submissionId });
        }
        pause = Math.max(pause, (error.retryAfter ?? 0) * 1000);
      }
    }
    return {
      data: { submissionId, status, ...(errorMessage && { errorMessage }) },
    };
  }
}
