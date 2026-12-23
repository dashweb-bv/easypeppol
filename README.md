# easypeppol

[![npm version](https://img.shields.io/npm/v/easypeppol.svg)](https://www.npmjs.com/package/easypeppol)
[![License](https://img.shields.io/npm/l/easypeppol.svg)](https://opensource.org/license/mit)

Send your UBL invoices through Peppol from Node.js with one call, together with the PDF and attachments.

- **No access point of your own.** The [Factuur Simpel Peppol API](https://www.budgetinvoice.com/features/peppol-api) checks your invoice, sends it over the Peppol network and follows its status.
- **Free to test.** With a Test key the invoice arrives in your own account and never at your customer.
- **Nothing is sent twice.** Give each invoice a key of its own, and you can safely repeat a request.
- **TypeScript types** for every request, answer and error, and no other dependencies.

## Before you start

1. [Create an account](https://www.budgetinvoice.com/developers/getting-started) and a Test key in the Peppol & PDF API console.
2. Store the key as the environment variable `API_KEY` on your server. Never use this package in a browser or app: others can read your key there.
3. [Request activation](https://www.budgetinvoice.com/support) of the Peppol API for your company. You can already do the first request below without it.

## Install

```sh
npm install easypeppol
```

You need Node.js 22.12 or later. TypeScript is optional, from version 5.7.

## First request

Check that your Test key works:

```js
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

const { data } = await peppol.listTestInvoices();
console.log(data);
```

Do you use CommonJS? Then write `const { EasyPeppol } = require('easypeppol');`.

## Send an invoice

```js
import { readFile } from 'node:fs/promises';
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

const { data } = await peppol.sendInvoice({
  // Your own value for this invoice. Use it again when no answer comes.
  idempotencyKey: 'invoice-2026-0001',
  body: { xml: await readFile('invoice.xml', 'base64') },
});
console.log(data.submissionId, data.status);
```

`xml` is one UBL invoice in base64, with the Peppol address of the recipient in it. Do you have the XML as a text? Then use `Buffer.from(xml).toString('base64')`.

### With the PDF and attachments

```js
import { readFile } from 'node:fs/promises';
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

await peppol.sendInvoice({
  idempotencyKey: 'invoice-2026-0002',
  body: {
    xml: await readFile('invoice.xml', 'base64'),
    pdf: await readFile('invoice.pdf', 'base64'),
    attachments: [
      {
        filename: 'work-order.pdf',
        content: await readFile('work-order.pdf', 'base64'),
      },
    ],
  },
});
```

The API puts the files in the UBL invoice for you. The UBL is always needed: a PDF alone is not an e-invoice.

Do you still need to make the PDF? [easyinvoice](https://www.npmjs.com/package/easyinvoice) creates it from your data. One API key can have the permissions for both packages.

## Follow the status

The invoice is sent in the background, so the first status is `sending`:

```js
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

const { data } = await peppol.getStatus({
  // The submissionId that sendInvoice gave you.
  submissionId: 'bd9f47f3-7bc4-4760-a1dc-8c33df6496f3',
});
console.log(data.status);
```

| Status        | Meaning                                                                                        |
| ------------- | ---------------------------------------------------------------------------------------------- |
| `sending`     | The invoice is on its way. Most invoices get their final status within a minute.               |
| `delivered`   | The invoice was delivered.                                                                     |
| `failed`      | The invoice was not delivered. `errorMessage` says why. Send it again with a new key.          |
| `unconfirmed` | The network did not confirm the delivery. Ask the recipient before you send the invoice again. |

Do you want a message for every new status? Set up a [webhook](https://www.budgetinvoice.com/developers/webhooks).

## Errors

An error from the API is an `ApiError`:

```js
import { readFile } from 'node:fs/promises';
import { ApiError, EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

try {
  await peppol.sendInvoice({
    idempotencyKey: 'invoice-2026-0003',
    body: { xml: await readFile('invoice.xml', 'base64') },
  });
} catch (error) {
  // Without an answer from the API it is another error, such as a TimeoutError.
  if (!(error instanceof ApiError)) throw error;
  console.error(error.status, error.code, error.message, error.requestId);
}
```

- `status` and `code` are for your code. [All codes](https://www.budgetinvoice.com/developers/errors) are in the documentation. The API can add codes, so go by `status` for a code that you do not know.
- `errors` has the field and the message of each error in your input.
- `requestId` lets support find the request. Keep it in your log. Only an error that does not reach the API has none.
- `submissionId` is the earlier submission when the `code` is `duplicate_invoice`, if you sent that one with the API.

### Repeat a request

When a request goes over a [limit](https://www.budgetinvoice.com/developers/limits), the package waits for as long as the API asks and repeats it, at most two times. When the API asks for more than a minute, you get the error at once, with the number of seconds in `retryAfter`.

It repeats nothing else, because the invoice may already have been accepted. When no answer comes within five minutes, or one with status 500 or 503, repeat the request yourself with the same `idempotencyKey`. The invoice is then not sent twice: you get the first submission back, with the status that it has by then. Check that status, because it can already be `failed`.

## Go live

Replace the Test key, which starts with `fs_test_`, by a Live key, which starts with `fs_live_`. Your code stays the same, but `listTestInvoices` only works with a Test key. With a Live key the invoice really goes to your customer and you [pay per invoice](https://www.budgetinvoice.com/features/peppol-api).

## Options

```js
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({
  apiKey: process.env.API_KEY,
  // How often a request over a limit is repeated. 0 turns it off.
  maxRetries: 5,
  // Your own fetch, such as one with a shorter time limit. This one keeps a log.
  fetch: async (url, init) => {
    const response = await fetch(url, init);
    console.log(response.status, response.headers.get('x-request-id'));
    return response;
  },
});

await peppol.listTestInvoices();
```

`baseUrl` is for another address of the API than `https://api.budgetinvoice.com`.

## Versions

This package follows [semantic versioning](https://semver.org). A new major version is a change that can ask something of your code. An older version keeps working for as long as the [version of the API](https://www.budgetinvoice.com/developers/versions) that it calls.

## Support

Read the [API reference](https://www.budgetinvoice.com/developers/reference/peppol-api). Does the package not do what it should? [Open an issue](https://github.com/dashweb-bv/easypeppol/issues), without an API key or an invoice in it. For your account and your invoices, [ask us](https://www.budgetinvoice.com/support).

This package is made by Dashweb B.V., the company behind Factuur Simpel, and not by OpenPeppol.

[MIT license](https://opensource.org/license/mit)
