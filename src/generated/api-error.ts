// Generated; do not edit.

import type {
  ApiErrorBody,
  ApiErrorCode,
  ApiErrorProblem,
  ApiFieldError,
} from './types.js';

/** An error that the API answered with. */
export class ApiError extends Error {
  static {
    this.prototype.name = 'ApiError';
  }

  /** The HTTP status. */
  declare readonly status: number;
  /** What went wrong. The API can add codes: go by `status` for a new one. */
  declare readonly code?: ApiErrorCode | (string & {});
  /** For wrong input: what is wrong with each field. */
  declare readonly errors?: ApiFieldError[];
  /** The ID of the request, for your log and for support. */
  declare readonly requestId?: string;
  /** With status 429: the number of seconds to wait. */
  declare readonly retryAfter?: number;
  /** The submission of the invoice, when the API already has one. */
  declare readonly submissionId?: string;
  /** With `invoice_has_problems`: what is wrong in the invoice. */
  declare readonly problems?: ApiErrorProblem[];

  constructor(response: Response, body: Partial<ApiErrorBody> = {}) {
    // `statusCode` and `error` are older fields that new code does not use.
    const { message, statusCode: _statusCode, error: _error, ...fields } = body;
    super(message ?? `The API answered with HTTP status ${response.status}`);
    const requestId = response.headers.get('x-request-id');
    const retryAfter = Number(response.headers.get('retry-after'));
    Object.assign(
      this,
      requestId && { requestId },
      retryAfter > 0 && { retryAfter },
      fields,
      { status: response.status },
    );
  }
}
