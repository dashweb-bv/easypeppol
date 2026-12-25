# easypeppol

[![npm version](https://img.shields.io/npm/v/easypeppol.svg)](https://www.npmjs.com/package/easypeppol)
[![License](https://img.shields.io/npm/l/easypeppol.svg)](https://opensource.org/license/mit)

Send invoices and credit notes through Peppol from Node.js with one call: give the details, such as the customer and the lines, or your own UBL.

- **No access point of your own.** The [Factuur Simpel Peppol API](https://www.budgetinvoice.com/features/peppol-api) checks your invoice, sends it over the Peppol network and follows its status.
- **Free to test.** With a Test key the invoice arrives in your own account and never at your customer.
- **No need to keep asking.** A [webhook](#webhooks) tells your server when an invoice is delivered, or why not.
- **With or without UBL.** Give the [details](#with-details), and the API makes the UBL and a PDF for your customer. Or send [your own UBL](#with-your-own-ubl). Do you only have a PDF? The API [reads the invoice from it](#only-a-pdf), and sends it after your approval.
- **Receive too.** Your software can [get the invoices](#receive-invoices) that your suppliers send you through Peppol.
- **Nothing is sent twice.** Give each invoice a key of its own, and you can safely repeat a request.
- **TypeScript types** for every request, answer and error, and no other dependencies.

## Pricing

This package, testing with a Test key and your Peppol registration are free. With a Live key you pay for each invoice that you send. You need no plan, and there is no monthly fee and no minimum volume.

| Invoices per year | Price per invoice |
| ----------------- | ----------------- |
| 1 to 3,000        | €0.35             |
| 3,001 to 10,000   | €0.25             |
| 10,001 to 50,000  | €0.18             |
| 50,001 to 250,000 | €0.15             |
| From 250,001      | €0.12             |

All prices exclude VAT and can change, so [check the current prices](https://www.budgetinvoice.com/features/peppol-api#api-pricing-heading). Each price is only for the invoices in its own row: for 5,000 invoices in a year you pay 3,000 × €0.35 + 2,000 × €0.25 = €1,550. We count from the moment you create your account, and start again at 0 each year.

- **Only a PDF** costs €0.02 extra per invoice, because the API makes the e-invoice from it. An invoice as `details` costs the same as your own UBL, and a PDF or attachments with it cost nothing extra.
- **Receiving** invoices and viewing them in your account is free. One that your software [gets](#receive-invoices), or that is forwarded by email, costs the same as an invoice that you send and counts in the same table. You pay for it once.
- **What counts:** an invoice that the network accepted, also when the delivery fails after that. When you then send it again, it counts again.
- **What does not count:** an invoice that failed before that, a PDF that was not sent, and a repeated request with the same `idempotencyKey`.

## Before you start

1. [Create an account](https://www.budgetinvoice.com/developers/getting-started) and a Test key in the Peppol & PDF API console.
2. Store the key as the environment variable `API_KEY` on your server. Never use this package in a browser or app: others can read your key there.
3. Turn on Peppol in the settings of your account. You can already do the first request below without it.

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

`sendInvoice` takes the invoice in one of two ways, and does the rest for you:

| What you have                                                  | What you send               | What the API does                                              |
| -------------------------------------------------------------- | --------------------------- | -------------------------------------------------------------- |
| The details of the invoice, such as the customer and the lines | [`details`](#with-details)  | Calculates the totals and the VAT, and makes the UBL and a PDF |
| A UBL file from your own software                              | [`xml`](#with-your-own-ubl) | Checks your UBL and sends it                                   |

Send one of the two, not both. The price, the answer, the [status](#statuses) and the [webhooks](#webhooks) are the same, and `sendAndWait` takes both too. Do you have neither? Then [send only the PDF](#only-a-pdf).

### With details

```js
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

const { data } = await peppol.sendInvoice({
  // Your own value for this invoice. Use it again when no answer comes.
  idempotencyKey: 'invoice-2027-0001',
  body: {
    details: {
      number: '2027-0001',
      issueDate: '2027-01-15',
      dueDate: '2027-01-29',
      customer: {
        name: 'Klant A',
        street: 'Klantweg 10',
        zip: '3511 AA',
        city: 'Utrecht',
        country: 'NL',
        companyNumber: '87654321',
      },
      lines: [
        { description: 'Advice', quantity: 2, unitPrice: 95, vatRate: 21 },
        { description: 'Handbook', unitPrice: 25, vatRate: 9 },
      ],
      iban: 'NL91ABNA0417164300',
    },
  },
});
console.log(data.submissionId, data.status);
```

- The sender is your company, with the name, address and numbers from your settings in Factuur Simpel.
- The invoice goes to the Peppol ID that the `companyNumber` or `vatNumber` of the customer stands for. Does your customer have another one? Then give it in `peppolId`.
- Amounts are in euros and without VAT. Do your prices include VAT? Then set `pricesIncludeVat`.
- For lines without VAT, set `vatRate` to 0 and say why in `zeroVatReason`, such as `reverse_charge`.
- Is something wrong or missing? Then you get an [error](#errors) that names the fields, such as `details.lines[0].vatRate`, and nothing is sent.

[The reference](https://www.budgetinvoice.com/developers/reference/peppol-api) has all fields, such as discounts, a direct debit and a note.

### With your own UBL

```js
import { readFile } from 'node:fs/promises';
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

await peppol.sendInvoice({
  idempotencyKey: 'invoice-2026-0001',
  body: { xml: await readFile('invoice.xml', 'base64') },
});
```

`xml` is one UBL invoice in base64, with the Peppol address of the recipient in it. Do you have the XML as a text? Then use `Buffer.from(xml).toString('base64')`.

### Credit notes

With `details`, set `type` to `credit_note` and give the number of the invoice that it is about in `creditedInvoice`. Give all amounts as positive amounts:

```js
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

await peppol.sendInvoice({
  idempotencyKey: 'credit-2027-0002',
  body: {
    details: {
      type: 'credit_note',
      number: '2027-0002',
      creditedInvoice: '2027-0001',
      issueDate: '2027-01-20',
      customer: {
        name: 'Klant A',
        street: 'Klantweg 10',
        zip: '3511 AA',
        city: 'Utrecht',
        country: 'NL',
        companyNumber: '87654321',
      },
      lines: [{ description: 'Handbook', unitPrice: 25, vatRate: 9 }],
    },
  },
});
```

With your own UBL, send an `Invoice` with negative amounts. The API does not take a UBL `CreditNote`.

### A PDF and attachments

Add them next to `details` or `xml`:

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

The API puts the files in the UBL invoice for you. With `details` and without `pdf`, it makes a PDF itself, in a plain design. Do you want your own design? [easyinvoice](https://www.npmjs.com/package/easyinvoice) creates the PDF from your data. One API key can have the permissions for both packages.

### Only a PDF

Do you have nothing but the PDF of the invoice? Then send that:

```js
import { readFile } from 'node:fs/promises';
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

const { data } = await peppol.sendPdf({
  idempotencyKey: 'invoice-2026-0003',
  body: { pdf: await readFile('invoice.pdf', 'base64') },
});
console.log(data.submissionId, data.status);
```

The API reads the invoice from the PDF, and can make mistakes. So it sends nothing yet: the status becomes `awaiting_approval`, or `failed` when the PDF cannot be used. The [webhook message](#webhooks) and `getStatus` then have a `review`, with the `invoice` that it read and the `problems` that it found. Compare the invoice with the PDF before you approve it:

```js
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

await peppol.approvePdf({
  // The submissionId that sendPdf gave you.
  submissionId: '4d1c2f0a-8b7e-4c55-9f43-2a6be1d07c38',
});
```

Is something wrong? Then correct `review.invoice` and send it along, whole, as `body: { invoice }`. Only the sender, `supplier`, cannot be changed. You have 7 days to approve an invoice.

With `sendImmediately: true` next to `pdf`, an invoice goes out without your approval when the API finds nothing wrong. Otherwise it still waits for you.

## Webhooks

The invoice is sent in the background. With a webhook, your server gets a message as soon as the status changes, so you do not have to keep asking.

1. Open Webhooks in the [Peppol & PDF API console](https://app.budgetinvoice.com/api-console).
2. Fill in the address of your server for Test, for Live or for both. It has to start with `https://`.
3. Copy the signing secret there, and set it as the environment variable `WEBHOOK_SECRET` on your server. Test and Live each have their own.

Anyone who knows the address can send something to it, so check the signature of every message. That takes one more package:

```sh
npm install standardwebhooks
```

```js
import { createServer } from 'node:http';
import { text } from 'node:stream/consumers';
import { Webhook } from 'standardwebhooks';

const webhook = new Webhook(process.env.WEBHOOK_SECRET);

createServer(async (request, response) => {
  let message;
  try {
    // The signature is for the body as it came in, so do not parse it first.
    message = webhook.verify(await text(request), request.headers);
  } catch {
    response.writeHead(400).end();
    return;
  }
  console.log(message.submissionId, message.status, message.errorMessage);
  response.writeHead(204).end();
}).listen(3000);
```

Do you use Express? Then give this route `express.raw({ type: 'application/json', limit: '5mb' })`, and check `request.body`.

A message looks like this. [The reference](https://www.budgetinvoice.com/developers/reference/peppol-api#webhook) has all fields.

```json
{
  "submissionId": "bd9f47f3-7bc4-4760-a1dc-8c33df6496f3",
  "filename": "invoice-bd9f47f3.xml",
  "status": "delivered",
  "targetNetwork": "auto",
  "recipient": { "scheme": "0106", "id": "00844444" },
  "updatedAt": "2027-01-15T09:42:11.202Z"
}
```

- Answer within 10 seconds with a status from 200 to 299, and do heavy work after that. Otherwise the API tries again, seven more times in about a day.
- The same message can come more than once, with the same `webhook-id` in its headers. Process it once.
- Messages can come in a different order. Skip one with an older `updatedAt` than you already have.

With **Send test message** in the console you try your address. That message has `test: true` and is about an invoice that does not exist. [Read more about webhooks](https://www.budgetinvoice.com/developers/webhooks).

## Receive invoices

Your software can also get the invoices and credit notes that you receive through Peppol, each with the UBL file and a PDF. Turn it on under Received in the [Peppol & PDF API console](https://app.budgetinvoice.com/api-console), for Test, for Live or for both. You get what arrives after that.

Get them with an API key that has the permission to receive:

```js
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

// Only what you did not get with getReceivedDocument yet.
const list = peppol.listReceivedDocumentsAll({ fetched: false });
for await (const { documentId } of list) {
  const { data } = await peppol.getReceivedDocument({ documentId });
  console.log(data.type, data.supplier.name, data.number, data.total);
}
```

- The files are at `files.ubl.url` and `files.pdf.url`. The links need no API key: anyone who has them can download the files, so keep them secret.
- Download the files within 30 days. After that, the links and `getReceivedDocument` no longer work.
- With a Live key you pay for a document once, the same as for an invoice that you send. If your balance is too low for it, you get an error with the code `insufficient_balance` and pay nothing. The list and everything with a Test key are free.

Your [webhook](#webhooks) can get them too, as soon as they arrive. Such a message has the `type` `peppol.document.received`, and in `document` the same as `getReceivedDocument` gives in `data`. A document that only your webhook got stays new in the list, until you get it with `getReceivedDocument`: compare the `documentId` when you use both. A message about a status has no `type`. Let your server handle both before you turn it on. [Read more about received documents](https://www.budgetinvoice.com/developers/webhooks#received-documents).

## Wait until the invoice is sent

`sendInvoice` answers as soon as the API has the invoice. Do you want to know that it was sent, without a webhook? Then use `sendAndWait`:

```js
import { readFile } from 'node:fs/promises';
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

const { data } = await peppol.sendAndWait({
  idempotencyKey: 'invoice-2026-0004',
  body: { xml: await readFile('invoice.xml', 'base64') },
});
console.log(data.submissionId, data.status, data.errorMessage);
```

**It does not wait until the recipient has the invoice.** That can take a while: often less than a minute, but sometimes several minutes. Use a [webhook](#webhooks) or [request the status](#request-the-status-yourself) to hear whether it was delivered.

Check the `status` that you get:

- `sent`: the network accepted the invoice and is delivering it, which can still fail.
- `failed`: the invoice was refused. You get no error for this. `errorMessage` says why, such as a recipient who is not on Peppol.
- `unconfirmed`: the network gave no answer. The invoice may have been sent, so ask the recipient before you send it again.
- `sending`: the time was up before it was known. The API goes on with the invoice, so do not send it again with another key. Call `sendAndWait` again with the same `idempotencyKey` to wait longer.
- `delivered`: the recipient already has it, for example when you repeat a call.

It waits for a minute at most, or for the number of milliseconds in `timeoutMs`. The API key needs the permissions to send and to request the status. Without the second one, the API still takes the invoice, and you get an error with its `submissionId`. For [only a PDF](#only-a-pdf), use a webhook.

## Request the status yourself

```js
import { EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

const { data } = await peppol.getStatus({
  // The submissionId that sendInvoice gave you.
  submissionId: 'bd9f47f3-7bc4-4760-a1dc-8c33df6496f3',
});
console.log(data.status);
```

While the status is `sending`, `data.sent` says whether the invoice went out.

## Statuses

| Status              | Meaning                                                                                        |
| ------------------- | ---------------------------------------------------------------------------------------------- |
| `reading`           | Only for a PDF without UBL: the API reads the invoice. You get no webhook message for this.    |
| `awaiting_approval` | Only for a PDF without UBL: the invoice waits for your approval.                               |
| `sending`           | The invoice is on its way. That often takes less than a minute, but sometimes several minutes. |
| `delivered`         | The invoice was delivered.                                                                     |
| `failed`            | The invoice was not delivered. `errorMessage` says why. Send it again with a new key.          |
| `unconfirmed`       | The network did not confirm the delivery. Ask the recipient before you send the invoice again. |

## Errors

An error from the API is an `ApiError`:

```js
import { readFile } from 'node:fs/promises';
import { ApiError, EasyPeppol } from 'easypeppol';

const peppol = new EasyPeppol({ apiKey: process.env.API_KEY });

try {
  await peppol.sendInvoice({
    idempotencyKey: 'invoice-2026-0005',
    body: { xml: await readFile('invoice.xml', 'base64') },
  });
} catch (error) {
  // Without an answer from the API it is another error, such as a TimeoutError.
  if (!(error instanceof ApiError)) throw error;
  console.error(error.status, error.code, error.message, error.requestId);
}
```

- `status` and `code` are for your code. [All codes](https://www.budgetinvoice.com/developers/errors) are in the documentation. The API can add codes, so go by `status` for a code that you do not know.
- `errors` has the field and the message of each error in your input, such as `details.customer.companyNumber`.
- `requestId` lets support find the request. Keep it in your log. Only an error that does not reach the API has none.
- `submissionId` is the submission that the API already has: the earlier one when the `code` is `duplicate_invoice`, if you sent that one with the API, or the new one after `sendAndWait`.
- `problems` is what is wrong in the invoice when the `code` is `invoice_has_problems`, after `approvePdf`.

Any other error means that no answer came, or that the call has a mistake, such as an `idempotencyKey` with a space in it. After a mistake, nothing was sent.

### Repeat a request

When a request goes over a [limit](https://www.budgetinvoice.com/developers/limits), the package waits for as long as the API asks and repeats it, at most two times. When the API asks for more than a minute, you get the error at once, with the number of seconds in `retryAfter`.

It repeats nothing else, because the invoice may already have been accepted. When no answer comes within five minutes, or one with status 500 or 503, repeat the request yourself with the same `idempotencyKey`. The invoice is then not sent twice: you get the first submission back, with the status that it has by then. Check that status, because it can already be `failed`.

`approvePdf` has no key. When no answer comes, request the status first: with `awaiting_approval` you can approve the invoice again.

## Go live

Activate the Peppol API in the [Peppol & PDF API console](https://app.budgetinvoice.com/api-console) and top up your balance. Then replace the Test key, which starts with `fs_test_`, by a Live key, which starts with `fs_live_`. Do you use a webhook? Then set the Live signing secret with it. Your code stays the same, but `listTestInvoices` only works with a Test key. With a Live key the invoice really goes to your customer and its [price](https://www.budgetinvoice.com/features/peppol-api) comes off your balance. When the balance is too low, the API sends nothing and the `code` is `insufficient_balance`: top up and repeat the request with the same `idempotencyKey`.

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

This package follows [semantic versioning](https://semver.org). A new major version is a change that can ask something of your code. A minor version can add to the types what the API has added, such as a status. An older version keeps working for as long as the [version of the API](https://www.budgetinvoice.com/developers/versions) that it calls.

## Support

Read the [API reference](https://www.budgetinvoice.com/developers/reference/peppol-api). Does the package not do what it should? [Open an issue](https://github.com/dashweb-bv/easypeppol/issues), without an API key or an invoice in it. For your account and your invoices, [ask us](https://www.budgetinvoice.com/support).

This package is made by Dashweb B.V., the company behind Factuur Simpel, and not by OpenPeppol.

[MIT license](https://opensource.org/license/mit)
