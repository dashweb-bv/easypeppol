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
  const [status, answer, extra] = answers.shift();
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

test('loads in CommonJS', () => {
  const require = createRequire(import.meta.url);
  assert.equal(require('../dist/index.js').EasyPeppol, EasyPeppol);
});
