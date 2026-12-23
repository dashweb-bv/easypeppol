// Generated; do not edit.

import { Http, type ClientOptions } from './http.js';
import type * as types from './types.js';

/** The API with one API key. Use it on a server only. */
export class EasyPeppol {
  readonly #http: Http;

  constructor(options: ClientOptions) {
    const http = new Http('easypeppol/1.0.0', options);
    this.#http = http;
  }

  /**
   * Submit one UBL XML invoice to Peppol
   *
   * Checks a single UBL XML invoice, saves it as a submission and queues it for sending.
   *
   * **Authentication**
   * - Send an API key with the permission to send e-invoices through Peppol as a bearer token: `Authorization: Bearer <API key>`. A Test key starts with `fs_test_` and a Live key with `fs_live_`.
   * - Create the key in Factuur Simpel, under API keys, and follow the [documentation](https://www.budgetinvoice.com/developers) for a complete example.
   *
   * **Input requirements**
   * - `xml` must be a base64-encoded XML document.
   * - ZIP files are rejected for this endpoint.
   * - XML must be a valid UBL invoice and include a recipient Peppol identifier.
   *
   * **PDF and other files**
   * - Send the PDF of the invoice in `pdf`, and supporting documents such as a work order in `attachments`, each in base64. You can also leave them out, or put them in the XML yourself.
   * - We add them to the UBL invoice as `cac:AdditionalDocumentReference`, as Peppol BIS Billing 3.0 carries them: the invoice PDF before the files that the XML already has, named after the invoice number, and the attachments after them. The XML is otherwise sent as you sent it. Many receivers show the first PDF as the invoice, so send the invoice PDF in `pdf` or in the XML.
   * - Attachments may be PDF, PNG, JPEG, CSV, XLSX or ODS files, the file types of Peppol BIS Billing 3.0; a spreadsheet with macros is refused. The invoice can hold at most 10 files, `pdf` and the files that the XML already has included. The files in `pdf` and `attachments` may be 10 MB together before base64. Every file must be new to the invoice and have its own name: leave out `pdf` when the XML already has the invoice PDF.
   * - Files reach the recipient over Peppol. KSeF cannot carry them, so a request with files and `targetNetwork` `ksef` is refused. A signed XML cannot take files, as they would break the signature.
   *
   * **Response behavior**
   * - HTTP `200` with `data.status` `sending` means that the invoice was accepted and is sent in the background. It does not mean that the recipient has it.
   * - The final result is `delivered`, `failed` or `unconfirmed`. Get it with `GET /v1/peppol/invoice/{submissionId}`, or through your callback URL.
   * - `unconfirmed` means that the network gave no answer, or did not confirm the delivery within an hour. The invoice may have been delivered, and the status still changes when the network reports the result. It is never sent again automatically. Check with the recipient before you send it again.
   *
   * **Repeating a request**
   * - Send an `Idempotency-Key` header with a unique value per invoice, such as a UUID. When you get no response, repeat the request with the same key: you get the original submission and the invoice is not sent twice.
   * - Without the header, every accepted request is a new submission.
   * - A request that was refused with an error does not use up its key. To send a `failed` invoice again, use a new key.
   *
   * **Duplicate invoices**
   * - With a Live key you send an invoice number (`cbc:ID`) once. While an earlier submission with that number is `sending`, `delivered` or `unconfirmed`, the request gets HTTP `409` `duplicate_invoice` with the `submissionId` of that submission. After `failed`, you can send it again.
   * - XML that is identical to an invoice that was sent through bulk sending is refused in the same way, without a `submissionId`.
   * - To send an `unconfirmed` invoice again after the recipient said that it did not arrive, use the send history in Factuur Simpel.
   * - With a Test key you can send the same invoice number more than once.
   */
  sendInvoice(params: types.SendInvoiceParams): Promise<types.PeppolInvoiceResponse> {
    return this.#http.request('POST', '/v1/peppol/invoice', params);
  }

  /**
   * Get the status of a submitted invoice
   *
   * Returns the current status of one submission. Send an API key with the permission to request the status of e-invoices as a bearer token. A Test key only finds test submissions, a Live key only live ones.
   *
   * Most invoices get their final status within a minute. Wait a few seconds between requests, and stop when the status is `delivered`, `failed` or `unconfirmed`. Use a callback URL to hear about changes without asking.
   */
  getStatus(params: types.GetStatusParams): Promise<types.PeppolInvoiceStatusResponse> {
    return this.#http.request('GET', '/v1/peppol/invoice/{submissionId}', params);
  }

  /**
   * Check a Test key with a fixed sample invoice
   *
   * The first request for a new integration: it shows that your Test key works. The answer is always the same invented invoice. It reads nothing from your account and sends nothing.
   *
   * Any Test key works, whatever its permissions. A key without a permission for the Peppol API needs a plan with API access.
   */
  listTestInvoices(): Promise<types.SampleInvoicesResponse> {
    return this.#http.request('GET', '/v1/test/invoices');
  }
}
