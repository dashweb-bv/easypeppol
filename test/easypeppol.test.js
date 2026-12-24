import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { json } from 'node:stream/consumers';
import { after, before, beforeEach, test } from 'node:test';
import { ApiError, EasyPeppol } from '../dist/index.js';

const ID = 'bd9f47f3-7bc4-4760-a1dc-8c33df6496f3';

// A server on this computer that takes the place of the API. It keeps the
// requests and gives the answers one by one.
let peppol;
let requests;
let answers;
const server = createServer(async (request, response) => {
  const { method, url, headers } = request;
  const body = method === 'POST' ? await json(request) : undefined;
  requests.push({ method, url, headers, body });
  const next = answers.shift();
  // Without an answer the request hangs.
  if (!next) return;
  const [status, answer, extra] = next;
  response.writeHead(status, extra).end(JSON.stringify(answer));
});

before(async () => {
  await once(server.listen(0, '127.0.0.1'), 'listening');
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  peppol = new EasyPeppol({ apiKey: 'fs_test_key', baseUrl });
});
after(() => {
  server.close();
  server.closeAllConnections();
});
beforeEach(() => {
  requests = [];
});

test('sends an invoice and requests its status', async () => {
  const sent = { data: { submissionId: ID, success: true, status: 'sending' } };
  const delivered = { data: { submissionId: ID, status: 'delivered' } };
  answers = [
    [200, sent],
    [200, delivered],
  ];
  const body = { xml: 'PEludm9pY2UvPg==' };
  assert.deepEqual(
    await peppol.sendInvoice({ idempotencyKey: 'invoice-1', body }),
    sent,
  );
  assert.deepEqual(await peppol.getStatus({ submissionId: ID }), delivered);

  const [send, status] = requests;
  assert.equal(`${send.method} ${send.url}`, 'POST /v1/peppol/invoice');
  assert.equal(send.headers.authorization, 'Bearer fs_test_key');
  assert.equal(send.headers['idempotency-key'], 'invoice-1');
  assert.deepEqual(send.body, body);
  assert.equal(
    `${status.method} ${status.url}`,
    `GET /v1/peppol/invoice/${ID}`,
  );
});

test('gives an error of the API as an ApiError', async () => {
  const error = {
    code: 'duplicate_invoice',
    message: 'This invoice number was already sent.',
    requestId: ID,
    submissionId: ID,
  };
  answers = [[409, error]];
  await assert.rejects(peppol.sendInvoice({ body: { xml: '' } }), (thrown) => {
    assert.ok(thrown instanceof ApiError);
    assert.deepEqual(
      { ...thrown, message: thrown.message },
      { ...error, status: 409 },
    );
    return true;
  });
  assert.equal(requests.length, 1);
});

test('repeats the same request after a limit, and nothing else', async () => {
  const limited = { code: 'rate_limit_exceeded', message: 'Too many requests' };
  answers = [
    [429, limited, { 'Retry-After': '1' }],
    [200, { data: [] }],
  ];
  assert.deepEqual(await peppol.listTestInvoices(), { data: [] });
  assert.equal(requests.length, 2);

  requests = [];
  answers = [
    [500, { code: 'internal_error', message: 'Something went wrong' }],
  ];
  await assert.rejects(peppol.listTestInvoices(), { status: 500 });
  assert.equal(requests.length, 1);
});

const invoice = { idempotencyKey: 'invoice-1', body: { xml: '' } };
const answerWith = (status, sent) => [
  200,
  { data: { submissionId: ID, status, sent } },
];

test('sends an invoice once and waits until it is sent', async () => {
  answers = [
    answerWith('sending'),
    [503, { code: 'service_unavailable', message: 'Try again' }],
    answerWith('sending', false),
    answerWith('sending', true),
    answerWith('delivered'),
  ];
  assert.deepEqual(await peppol.sendAndWait(invoice), {
    data: { submissionId: ID, status: 'sent' },
  });
  assert.deepEqual(
    requests.map(({ method, url }) => `${method} ${url}`),
    [
      'POST /v1/peppol/invoice',
      `GET /v1/peppol/invoice/${ID}`,
      `GET /v1/peppol/invoice/${ID}`,
      `GET /v1/peppol/invoice/${ID}`,
    ],
  );
  assert.equal(requests[0].headers['idempotency-key'], 'invoice-1');
  assert.deepEqual(requests[0].body, invoice.body);
});

test('gives another result with its reason, also when it is already there', async () => {
  const data = {
    submissionId: ID,
    status: 'failed',
    errorMessage: 'The recipient is not registered with Peppol.',
  };
  answers = [[200, { data: { ...data, success: false } }]];
  assert.deepEqual(await peppol.sendAndWait(invoice), { data });
  assert.equal(requests.length, 1);

  answers = [answerWith('sending'), [200, { data }]];
  assert.deepEqual(await peppol.sendAndWait(invoice), { data });
});

test('stops waiting when the time is up, without an error', async () => {
  const limited = { code: 'rate_limit_exceeded', message: 'Too many requests' };
  for (const [timeoutMs, check] of [
    [1300, answerWith('sending', false)],
    // An answer without the submission.
    [1300, [200, { data: null }]],
    // Without the wait of 30 seconds there would be time for another check.
    [3500, [429, limited, { 'Retry-After': '30' }]],
    // A check that hangs.
    [1300, undefined],
  ]) {
    requests = [];
    answers = [answerWith('sending'), check];
    const start = Date.now();
    assert.deepEqual(await peppol.sendAndWait({ ...invoice, timeoutMs }), {
      data: { submissionId: ID, status: 'sending' },
    });
    assert.ok(Date.now() - start < 10_000);
    assert.equal(requests.length, 2);
  }
});

test('sends nothing after a mistake in the call', async () => {
  for (const mistake of [
    { idempotencyKey: undefined },
    { timeoutMs: '1300' },
    { timeoutMs: Infinity },
  ]) {
    await assert.rejects(peppol.sendAndWait({ ...invoice, ...mistake }), {
      name: 'TypeError',
    });
  }
  assert.equal(requests.length, 0);
});

test('keeps the submission when its status cannot be requested', async () => {
  const code = 'insufficient_permission';
  answers = [answerWith('sending'), [403, { code, message: 'No permission' }]];
  await assert.rejects(peppol.sendAndWait(invoice), {
    name: 'ApiError',
    code,
    submissionId: ID,
  });
});

test('loads in CommonJS', () => {
  const require = createRequire(import.meta.url);
  assert.equal(require('../dist/index.js').EasyPeppol, EasyPeppol);
});
