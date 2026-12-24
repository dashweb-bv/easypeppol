// Generated; do not edit.

import { allPages, Http, type ClientOptions } from './http.js';
import type * as types from './types.js';

/** The API with one API key. Use it on a server only. */
export class EasyPeppol {
  readonly #http: Http;

  constructor(options: ClientOptions) {
    const http = new Http('easypeppol/1.3.0', options);
    this.#http = http;
  }

  /**
   * Submit one invoice or credit note to Peppol
   *
   * Checks a single invoice, saves it as a submission and queues it for sending. Send the invoice as `details`, such as the customer and the lines, and we make the UBL and the PDF. Or send your own UBL in `xml`. A request holds one of the two.
   *
   * **Authentication**
   * - Send an API key with the permission to send e-invoices through Peppol as a bearer token: `Authorization: Bearer <API key>`. A Test key starts with `fs_test_` and a Live key with `fs_live_`.
   * - Create the key in Factuur Simpel, under API keys, and follow the [documentation](https://www.budgetinvoice.com/developers) for a complete example.
   *
   * **An invoice as details**
   * - Give the number, the dates, the customer and the lines in `details`. We calculate the totals and the VAT by the rules of Peppol, once per VAT rate. Amounts are in euros.
   * - The sender is the company of the API key, with the name, address, VAT number and registration number from the settings of the app. The IBAN comes from the request.
   * - The invoice goes to `customer.peppolId`. Without it, we use the Peppol ID that the registration number or VAT number of the customer stands for.
   * - For a credit note, set `type` to `credit_note`, give the number of the original invoice in `creditedInvoice`, and give all amounts as positive amounts.
   * - For lines without VAT, set `vatRate` to 0 and say why in `zeroVatReason`. One invoice can have one such reason.
   * - We add a PDF of the invoice for the recipient, in Dutch or English. To use your own, send it in `pdf`.
   * - Wrong or missing details give `validation_failed`, and `errors` says which fields, such as `details.lines[0].vatRate`. Nothing is sent then.
   * - Details go through Peppol, so there is no `targetNetwork`. For KSeF, or for something that `details` does not have, send UBL.
   *
   * **An invoice as UBL**
   * - `xml` must be a base64-encoded XML document.
   * - ZIP files are rejected for this endpoint.
   * - XML must be a valid UBL invoice and include a recipient Peppol identifier.
   *
   * **PDF and other files**
   * - With UBL, send the PDF of the invoice in `pdf`, and supporting documents such as a work order in `attachments`, each in base64. You can also leave them out, or put them in the XML yourself.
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
   * - With a Live key you send an invoice number (`number`, or `cbc:ID` in UBL) once. While an earlier submission with that number is `sending`, `delivered` or `unconfirmed`, the request gets HTTP `409` `duplicate_invoice` with the `submissionId` of that submission. After `failed`, you can send it again.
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
   * While the status is `sending`, `sent` says whether the invoice went out. The delivery after that often takes less than a minute, but sometimes several minutes. Wait a few seconds between requests, and stop when the status is `delivered`, `failed` or `unconfirmed`. Use a callback URL to hear about changes without asking.
   *
   * An invoice that you sent as a PDF is first `reading`. With `awaiting_approval`, `review` holds the invoice that we read, for you to check and approve.
   */
  getStatus(params: types.GetStatusParams): Promise<types.PeppolInvoiceStatusResponse> {
    return this.#http.request('GET', '/v1/peppol/invoice/{submissionId}', params);
  }

  /**
   * Submit one PDF invoice to Peppol
   *
   * Reads an invoice or credit note from a PDF, makes a UBL invoice of it and sends that through Peppol with the PDF in it. Use this route when your software makes no UBL. When it does, send the UBL with `POST /v1/peppol/invoice`: then nothing has to be read.
   *
   * **What happens**
   * 1. The answer comes at once, with the status `reading`. Reading a PDF usually takes less than a minute, and longer when many are waiting.
   * 2. The status becomes `awaiting_approval`. Your callback URL and `GET /v1/peppol/invoice/{submissionId}` give the invoice as data in `review`, with every problem that we found.
   * 3. Compare `review.invoice` with the PDF and approve it with `POST /v1/peppol/invoice/{submissionId}/approve`, with corrections when something is wrong. From then on it goes like any other invoice: `sending`, and then `delivered`, `failed` or `unconfirmed`.
   *
   * **Sending immediately**
   * - We read a PDF with AI, which can make mistakes, and an invoice that was sent cannot be taken back. That is why `sendImmediately` is `false` by default.
   * - With `sendImmediately` `true`, the invoice goes out without your approval, but only when our checks find nothing: the lines add up to the total on the PDF, the sender is your company, the number was not sent before, the customer receives invoices on Peppol and your balance is enough. Otherwise it still waits for your approval, so always handle `awaiting_approval`.
   * - These checks do not see every mistake, such as a wrong description or due date.
   *
   * **The PDF**
   * - One invoice or credit note in each PDF, in euros, at most 5 MB before base64 and 20 pages, without a password. A scan works when it is sharp.
   * - The sender on the PDF has to be your own company.
   * - We look for the Peppol ID of the customer on the PDF, in your earlier PDF invoices for this customer, and by its company registration number and VAT number. When that finds nothing and the KVK number of a Dutch customer is missing, we look the number up in the Dutch business register, and only use it when exactly one company with that name is registered at that address.
   * - A PDF that holds no invoice gets the status `failed` with the reason in `errorMessage`.
   *
   * **Limits**
   * - You have 7 days to approve an invoice. After that it is `failed` and you send the PDF again.
   * - At most 500 PDFs in 24 hours can stay without being sent. Test and Live count separately.
   *
   * **Repeating a request**
   * - Send an `Idempotency-Key` header with a unique value per invoice, such as a UUID. When you get no response, repeat the request with the same key: you get the original submission.
   *
   * **Test and Live**
   * - A Test key reads the PDF and checks it as a Live key does. When you approve it, the invoice goes to your own company and never to the customer.
   * - A PDF invoice costs more than a UBL invoice, and only when it was sent with a Live key. The prices are in Factuur Simpel.
   */
  sendPdf(params: types.SendPdfParams): Promise<types.PeppolPdfInvoiceResponse> {
    return this.#http.request('POST', '/v1/peppol/invoice/pdf', params);
  }

  /**
   * Approve a PDF invoice and send it
   *
   * Sends an invoice that we read from a PDF and that has the status `awaiting_approval`.
   *
   * - Without `invoice` in the request, it goes out as we read it. That works when `review.canApprove` is `true`.
   * - When something is wrong, take `review.invoice`, change it and send it back whole as `invoice`. We check it again.
   * - When the customer has no Peppol ID yet, fill in `invoice.customer.peppolId`, such as `0106:00844444`. We remember it for the next PDF invoice for this customer, for Test and Live apart.
   * - With `invoice_has_problems`, nothing was sent or changed. Correct what `problems` names with `blocking` `true` and approve the invoice again.
   * - An invoice goes out once. When you repeat the request because you got no response, you can get `not_awaiting_approval`: request the status with `GET /v1/peppol/invoice/{submissionId}` to see that it was sent.
   */
  approvePdf(params: types.ApprovePdfParams): Promise<types.PeppolPdfInvoiceResponse> {
    return this.#http.request('POST', '/v1/peppol/invoice/{submissionId}/approve', params);
  }

  /**
   * List received documents
   *
   * The invoices and credit notes that you received through Peppol, the last one first. Send an API key with the permission to receive documents as a bearer token. A Test key only finds test documents, a Live key only live ones.
   *
   * You get the documents that arrived after you turned on receiving with the API, for 30 days. This list is free. With `fetched=false` you only get the documents that your software did not get yet.
   */
  listReceivedDocuments(params: types.ListReceivedDocumentsParams = {}): Promise<types.PeppolReceivedDocumentsResponse> {
    return this.#http.request('GET', '/v1/peppol/received-documents', params, ['fetched', 'limit', 'cursor']);
  }

  /**
   * The same from all pages: `for await (const item of peppol.listReceivedDocumentsAll())`.
   */
  listReceivedDocumentsAll(params: Omit<types.ListReceivedDocumentsParams, 'limit' | 'cursor'> = {}) {
    return allPages((cursor) =>
      this.listReceivedDocuments({ ...params, limit: 100, cursor }),
    );
  }

  /**
   * Get a received document
   *
   * One received document with links to its UBL file and a PDF, the same as in the webhook `peppol.document.received`.
   *
   * With a Live key you pay for a document at the first request for it, the same as for one document that you send. You pay once per document, also when your webhook or an email address gets it too. When you pay from a balance that is too low, you get `insufficient_balance` and pay nothing. Asking for it again is free, and so is all that you do with a Test key.
   */
  getReceivedDocument(params: types.GetReceivedDocumentParams): Promise<types.PeppolReceivedDocumentResponse> {
    return this.#http.request('GET', '/v1/peppol/received-documents/{documentId}', params);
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
