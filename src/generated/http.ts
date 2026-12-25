// Generated; do not edit.

import { setTimeout as sleep } from 'node:timers/promises';
import { ApiError } from './api-error.js';
import type { ApiErrorBody } from './types.js';

export interface ClientOptions {
  /** Starts with `fs_test_` or `fs_live_`, which decides between Test and Live. */
  apiKey: string | undefined;
  /** The address of the API, when it is another one than the default. */
  baseUrl?: string;
  /**
   * How often a request that goes over a limit is repeated, after the wait
   * that the API asks for: 2 times by default. A wait of more than a minute
   * gives the error at once.
   */
  maxRetries?: number;
  /** Your own `fetch`, such as one with a proxy or a log. */
  fetch?: typeof fetch;
}

type Params = {
  idempotencyKey?: string;
  body?: object;
  [pathOrQuery: string]: string | number | boolean | object | undefined;
};

const MAX_WAIT_SECONDS = 60;
// Long enough to send large files over a slow connection.
const TIME_LIMIT_MS = 5 * 60_000;

/** Makes the requests of the client. */
export class Http {
  // With #, a log of the client does not show the key.
  readonly #apiKey: string;
  readonly #userAgent: string;
  readonly #baseUrl: string;
  readonly #maxRetries: number;
  readonly #fetch: typeof fetch;

  /** `userAgent` tells the API which version of which package calls it. */
  constructor(
    userAgent: string,
    {
      apiKey,
      baseUrl = 'https://api.budgetinvoice.com',
      maxRetries = 2,
      fetch = (...request) => globalThis.fetch(...request),
    }: ClientOptions,
  ) {
    const key = apiKey?.trim();
    // The error of `fetch` for a key with a wrong character can show the key.
    if (!key || /[^\x21-\x7e]/.test(key)) {
      throw new TypeError('apiKey is missing or not valid');
    }
    this.#apiKey = key;
    this.#userAgent = userAgent;
    this.#baseUrl = baseUrl;
    this.#maxRetries = maxRetries;
    this.#fetch = fetch;
  }

  async request<Answer>(
    method: string,
    route: string,
    params?: Params,
    query?: string[],
  ): Promise<Answer> {
    const response = await this.#send(method, route, params, query);
    // What was deleted has no answer.
    if (method === 'DELETE' && response.status === 204) {
      return undefined as Answer;
    }
    const body = await readJson(response);
    // A server in between can answer with a page of its own.
    if (response.ok && body && 'data' in body) return body as Answer;
    throw new ApiError(response, body);
  }

  /** Downloads the file that the API redirects to. */
  async download(
    route: string,
    params: Params,
  ): Promise<Uint8Array<ArrayBuffer>> {
    const response = await this.#send('GET', route, params);
    const link = response.headers.get('location');
    if (response.status !== 302 || !link) {
      throw new ApiError(response, await readJson(response));
    }
    // A new request, because the storage must not get the API key.
    const file = await this.#fetch(link, {
      signal: AbortSignal.timeout(TIME_LIMIT_MS),
    });
    if (!file.ok) {
      throw new ApiError(file, {
        message: `The download of the file failed with HTTP status ${file.status}`,
        requestId: response.headers.get('x-request-id') ?? undefined,
      });
    }
    return new Uint8Array(await file.arrayBuffer());
  }

  async #send(
    method: string,
    route: string,
    { idempotencyKey, body, ...rest }: Params = {},
    query: string[] = [],
  ): Promise<Response> {
    const path = route.replace(/\{(\w+)\}/g, (_match, name: string) => {
      const value = rest[name];
      delete rest[name];
      // An empty ID would call another route.
      if (typeof value !== 'string' || !/^[\w-]+$/.test(value)) {
        throw new TypeError(`${name} is missing or not valid`);
      }
      return value;
    });
    const url = new URL(this.#baseUrl.replace(/\/$/, '') + path);
    for (const [name, value] of Object.entries(rest)) {
      if (value == null) continue;
      // An object with more than the request needs must not end up in the
      // address, which servers log, and a filter with a typo must not be lost.
      if (!query.includes(name)) {
        throw new TypeError(`${name} is not a parameter of ${method} ${route}`);
      }
      // The API takes several values with commas between them.
      const text = Array.isArray(value) ? value.join() : value;
      url.searchParams.set(name, text as string);
    }
    const headers: Record<string, string> = {
      Authorization: `Bearer ${this.#apiKey}`,
      'User-Agent': this.#userAgent,
    };
    if (idempotencyKey != null) {
      // The rule of the API, which refuses every other key.
      if (!/^[\x21-\x7e]+$/.test(idempotencyKey)) {
        throw new TypeError('idempotencyKey is missing or not valid');
      }
      headers['Idempotency-Key'] = idempotencyKey;
    }
    if (body != null) headers['Content-Type'] = 'application/json';
    // Before the first attempt, so that a repeated request is the same one.
    const json = body == null ? undefined : JSON.stringify(body);

    for (let retries = 0; ; retries++) {
      const response = await this.#fetch(url, {
        method,
        headers,
        body: json,
        // `fetch` would follow a redirect itself, with the API key.
        redirect: 'manual',
        signal: AbortSignal.timeout(TIME_LIMIT_MS),
      });
      // Only a request over a limit was certainly not carried out.
      const wait = Number(response.headers.get('retry-after'));
      if (
        response.status !== 429 ||
        // Written so that a `maxRetries` that is not a number repeats nothing.
        !(retries < this.#maxRetries) ||
        !(wait > 0 && wait <= MAX_WAIT_SECONDS)
      ) {
        return response;
      }
      await response.body?.cancel();
      await sleep(wait * 1000);
    }
  }
}

/** The JSON object of an answer. A server in between can answer without one. */
async function readJson(
  response: Response,
): Promise<Partial<ApiErrorBody> | undefined> {
  const text = await response.text();
  try {
    const body: unknown = JSON.parse(text);
    return body && typeof body === 'object' ? body : undefined;
  } catch {
    return undefined;
  }
}

/** The records of all pages, one page at a time. */
export async function* allPages<Item>(
  list: (
    cursor?: string,
  ) => Promise<{ data: Item[]; nextCursor: string | null }>,
): AsyncGenerator<Item, void, undefined> {
  let cursor: string | undefined;
  do {
    const page = await list(cursor);
    yield* page.data;
    cursor = page.nextCursor ?? undefined;
  } while (cursor);
}
