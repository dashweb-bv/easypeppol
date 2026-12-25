// Generated; do not edit.

interface components {
    schemas: {
        ApiFieldError: {
            /**
             * @description The field with the error, as a path from the request body such as `attachments[0].filename`, or the name of a header or path parameter.
             * @example attachments[0].filename
             */
            field: string;
            /**
             * @description What is wrong with it.
             * @example filename must not contain a path or a line break
             */
            message: string;
        };
        ApiErrorBody: {
            /**
             * @description What went wrong, for your code. A code keeps its meaning, but new codes can be added: handle a code that you do not know by the HTTP status.
             * @example validation_failed
             */
            code: string;
            /**
             * @description The same in English, for a person or a log. The text can change, so do not let your code depend on it.
             * @example xml must be base64 encoded
             */
            message: string;
            /** @description The fields with an error, when the input is wrong. */
            errors?: components["schemas"]["ApiFieldError"][];
            /**
             * Format: uuid
             * @description The ID of this request, also in the `x-request-id` header of every answer. Send it to support, so that they can find the request.
             * @example 0b8f5d0e-5c0f-4f3e-9d0a-7f0f1f6a2c11
             */
            requestId?: string;
            /**
             * @deprecated
             * @description The HTTP status, on some errors only. Use the status of the response.
             * @example 400
             */
            statusCode?: number;
            /**
             * @deprecated
             * @description The name of the HTTP status, on some errors only. Use `code`.
             * @example Bad Request
             */
            error?: string;
        };
        PeppolInvoiceConflict: {
            /**
             * @description Both mean that nothing was sent, because we already have a submission.
             * @example duplicate_invoice
             * @enum {string}
             */
            code: "idempotency_key_reused" | "duplicate_invoice";
            /**
             * @description The same in English, for a person or a log. The text can change, so do not let your code depend on it.
             * @example xml must be base64 encoded
             */
            message: string;
            /** @description The fields with an error, when the input is wrong. */
            errors?: components["schemas"]["ApiFieldError"][];
            /**
             * Format: uuid
             * @description The ID of this request, also in the `x-request-id` header of every answer. Send it to support, so that they can find the request.
             * @example 0b8f5d0e-5c0f-4f3e-9d0a-7f0f1f6a2c11
             */
            requestId?: string;
            /**
             * @deprecated
             * @description The HTTP status, on some errors only. Use the status of the response.
             * @example 400
             */
            statusCode?: number;
            /**
             * @deprecated
             * @description The name of the HTTP status, on some errors only. Use `code`.
             * @example Bad Request
             */
            error?: string;
            /**
             * Format: uuid
             * @description For `duplicate_invoice`: the earlier submission with this invoice number. Absent when it was sent through bulk sending.
             * @example 6c5f0f5e-2f1d-4c8e-9a55-3e1b2a7d9c01
             */
            submissionId?: string;
        };
        PeppolInvoiceAttachment: {
            /**
             * @description The file name that the recipient sees. Its extension must match the file: `.pdf`, `.png`, `.jpg`, `.jpeg`, `.csv`, `.xlsx` or `.ods`.
             * @example work-order-1001.pdf
             */
            filename: string;
            /**
             * Format: byte
             * @description Base64-encoded content of a PDF, PNG, JPEG, CSV, XLSX or ODS file, the file types of Peppol BIS Billing 3.0. A spreadsheet with macros is refused.
             */
            content: string;
            /**
             * @description A short description that the recipient sees with the file, such as `Work order`.
             * @example Work order
             */
            description?: string;
        };
        PeppolInvoiceRequest: {
            /**
             * Format: byte
             * @description Base64-encoded content of a single UBL XML invoice document (ZIP is not supported).
             * @example PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPEludm9pY2UgeG1sbnM9InVybjpvYXNpczpuYW1lczpzcGVjaWZpY2F0aW9uOnVibDpzY2hlbWE6eHNkOkludm9pY2UtMiIgeG1sbnM6Y2FjPSJ1cm46b2FzaXM6bmFtZXM6c3BlY2lmaWNhdGlvbjp1Ymw6c2NoZW1hOnhzZDpDb21tb25BZ2dyZWdhdGVDb21wb25lbnRzLTIiIHhtbG5zOmNiYz0idXJuOm9hc2lzOm5hbWVzOnNwZWNpZmljYXRpb246dWJsOnNjaGVtYTp4c2Q6Q29tbW9uQmFzaWNDb21wb25lbnRzLTIiPgogIDxjYmM6Q3VzdG9taXphdGlvbklEPnVybjpjZW4uZXU6ZW4xNjkzMToyMDE3I2NvbXBsaWFudCN1cm46ZmRjOnBlcHBvbC5ldToyMDE3OnBvYWNjOmJpbGxpbmc6My4wPC9jYmM6Q3VzdG9taXphdGlvbklEPgogIDxjYmM6UHJvZmlsZUlEPnVybjpmZGM6cGVwcG9sLmV1OjIwMTc6cG9hY2M6YmlsbGluZzowMToxLjA8L2NiYzpQcm9maWxlSUQ+CiAgPGNiYzpJRD5BQkNELjAwMDE8L2NiYzpJRD4KICA8Y2JjOklzc3VlRGF0ZT4yMDI2LTEyLTE2PC9jYmM6SXNzdWVEYXRlPgogIDxjYmM6RHVlRGF0ZT4yMDI2LTEyLTMwPC9jYmM6RHVlRGF0ZT4KICA8Y2JjOkludm9pY2VUeXBlQ29kZT4zODA8L2NiYzpJbnZvaWNlVHlwZUNvZGU+CiAgPGNiYzpEb2N1bWVudEN1cnJlbmN5Q29kZT5FVVI8L2NiYzpEb2N1bWVudEN1cnJlbmN5Q29kZT4KICA8Y2JjOkJ1eWVyUmVmZXJlbmNlPlBPLTE8L2NiYzpCdXllclJlZmVyZW5jZT4KICA8Y2FjOkFjY291bnRpbmdTdXBwbGllclBhcnR5PjxjYWM6UGFydHk+CiAgICA8Y2JjOkVuZHBvaW50SUQgc2NoZW1lSUQ9IjAxMDYiPjEyMzQ1Njc4PC9jYmM6RW5kcG9pbnRJRD4KICAgIDxjYWM6UG9zdGFsQWRkcmVzcz48Y2JjOlN0cmVldE5hbWU+Vm9vcmJlZWxkc3RyYWF0IDE8L2NiYzpTdHJlZXROYW1lPjxjYmM6Q2l0eU5hbWU+QW1zdGVyZGFtPC9jYmM6Q2l0eU5hbWU+PGNiYzpQb3N0YWxab25lPjEyMzQgQUI8L2NiYzpQb3N0YWxab25lPjxjYWM6Q291bnRyeT48Y2JjOklkZW50aWZpY2F0aW9uQ29kZT5OTDwvY2JjOklkZW50aWZpY2F0aW9uQ29kZT48L2NhYzpDb3VudHJ5PjwvY2FjOlBvc3RhbEFkZHJlc3M+CiAgICA8Y2FjOlBhcnR5VGF4U2NoZW1lPjxjYmM6Q29tcGFueUlEPk5MMTIzNDU2Nzg5QjAxPC9jYmM6Q29tcGFueUlEPjxjYWM6VGF4U2NoZW1lPjxjYmM6SUQ+VkFUPC9jYmM6SUQ+PC9jYWM6VGF4U2NoZW1lPjwvY2FjOlBhcnR5VGF4U2NoZW1lPgogICAgPGNhYzpQYXJ0eUxlZ2FsRW50aXR5PjxjYmM6UmVnaXN0cmF0aW9uTmFtZT5Wb29yYmVlbGQgQi5WLjwvY2JjOlJlZ2lzdHJhdGlvbk5hbWU+PGNiYzpDb21wYW55SUQgc2NoZW1lSUQ9IjAxMDYiPjEyMzQ1Njc4PC9jYmM6Q29tcGFueUlEPjwvY2FjOlBhcnR5TGVnYWxFbnRpdHk+CiAgPC9jYWM6UGFydHk+PC9jYWM6QWNjb3VudGluZ1N1cHBsaWVyUGFydHk+CiAgPGNhYzpBY2NvdW50aW5nQ3VzdG9tZXJQYXJ0eT48Y2FjOlBhcnR5PgogICAgPGNiYzpFbmRwb2ludElEIHNjaGVtZUlEPSIwMTA2Ij44NzY1NDMyMTwvY2JjOkVuZHBvaW50SUQ+CiAgICA8Y2FjOlBvc3RhbEFkZHJlc3M+PGNiYzpTdHJlZXROYW1lPktsYW50d2VnIDEwPC9jYmM6U3RyZWV0TmFtZT48Y2JjOkNpdHlOYW1lPlV0cmVjaHQ8L2NiYzpDaXR5TmFtZT48Y2JjOlBvc3RhbFpvbmU+MzUxMSBBQTwvY2JjOlBvc3RhbFpvbmU+PGNhYzpDb3VudHJ5PjxjYmM6SWRlbnRpZmljYXRpb25Db2RlPk5MPC9jYmM6SWRlbnRpZmljYXRpb25Db2RlPjwvY2FjOkNvdW50cnk+PC9jYWM6UG9zdGFsQWRkcmVzcz4KICAgIDxjYWM6UGFydHlMZWdhbEVudGl0eT48Y2JjOlJlZ2lzdHJhdGlvbk5hbWU+S2xhbnQgQTwvY2JjOlJlZ2lzdHJhdGlvbk5hbWU+PGNiYzpDb21wYW55SUQgc2NoZW1lSUQ9IjAxMDYiPjg3NjU0MzIxPC9jYmM6Q29tcGFueUlEPjwvY2FjOlBhcnR5TGVnYWxFbnRpdHk+CiAgPC9jYWM6UGFydHk+PC9jYWM6QWNjb3VudGluZ0N1c3RvbWVyUGFydHk+CiAgPGNhYzpQYXltZW50TWVhbnM+PGNiYzpQYXltZW50TWVhbnNDb2RlPjMwPC9jYmM6UGF5bWVudE1lYW5zQ29kZT48Y2JjOlBheW1lbnRJRD5BQkNELjAwMDE8L2NiYzpQYXltZW50SUQ+PGNhYzpQYXllZUZpbmFuY2lhbEFjY291bnQ+PGNiYzpJRD5OTDkxQUJOQTA0MTcxNjQzMDA8L2NiYzpJRD48L2NhYzpQYXllZUZpbmFuY2lhbEFjY291bnQ+PC9jYWM6UGF5bWVudE1lYW5zPgogIDxjYWM6VGF4VG90YWw+CiAgICA8Y2JjOlRheEFtb3VudCBjdXJyZW5jeUlEPSJFVVIiPjIxLjAwPC9jYmM6VGF4QW1vdW50PgogICAgPGNhYzpUYXhTdWJ0b3RhbD48Y2JjOlRheGFibGVBbW91bnQgY3VycmVuY3lJRD0iRVVSIj4xMDAuMDA8L2NiYzpUYXhhYmxlQW1vdW50PjxjYmM6VGF4QW1vdW50IGN1cnJlbmN5SUQ9IkVVUiI+MjEuMDA8L2NiYzpUYXhBbW91bnQ+PGNhYzpUYXhDYXRlZ29yeT48Y2JjOklEPlM8L2NiYzpJRD48Y2JjOlBlcmNlbnQ+MjE8L2NiYzpQZXJjZW50PjxjYWM6VGF4U2NoZW1lPjxjYmM6SUQ+VkFUPC9jYmM6SUQ+PC9jYWM6VGF4U2NoZW1lPjwvY2FjOlRheENhdGVnb3J5PjwvY2FjOlRheFN1YnRvdGFsPgogIDwvY2FjOlRheFRvdGFsPgogIDxjYWM6TGVnYWxNb25ldGFyeVRvdGFsPjxjYmM6TGluZUV4dGVuc2lvbkFtb3VudCBjdXJyZW5jeUlEPSJFVVIiPjEwMC4wMDwvY2JjOkxpbmVFeHRlbnNpb25BbW91bnQ+PGNiYzpUYXhFeGNsdXNpdmVBbW91bnQgY3VycmVuY3lJRD0iRVVSIj4xMDAuMDA8L2NiYzpUYXhFeGNsdXNpdmVBbW91bnQ+PGNiYzpUYXhJbmNsdXNpdmVBbW91bnQgY3VycmVuY3lJRD0iRVVSIj4xMjEuMDA8L2NiYzpUYXhJbmNsdXNpdmVBbW91bnQ+PGNiYzpQYXlhYmxlQW1vdW50IGN1cnJlbmN5SUQ9IkVVUiI+MTIxLjAwPC9jYmM6UGF5YWJsZUFtb3VudD48L2NhYzpMZWdhbE1vbmV0YXJ5VG90YWw+CiAgPGNhYzpJbnZvaWNlTGluZT4KICAgIDxjYmM6SUQ+MTwvY2JjOklEPjxjYmM6SW52b2ljZWRRdWFudGl0eSB1bml0Q29kZT0iQzYyIj4xPC9jYmM6SW52b2ljZWRRdWFudGl0eT48Y2JjOkxpbmVFeHRlbnNpb25BbW91bnQgY3VycmVuY3lJRD0iRVVSIj4xMDAuMDA8L2NiYzpMaW5lRXh0ZW5zaW9uQW1vdW50PgogICAgPGNhYzpJdGVtPjxjYmM6TmFtZT5Wb29yYmVlbGRwcm9kdWN0PC9jYmM6TmFtZT48Y2FjOkNsYXNzaWZpZWRUYXhDYXRlZ29yeT48Y2JjOklEPlM8L2NiYzpJRD48Y2JjOlBlcmNlbnQ+MjE8L2NiYzpQZXJjZW50PjxjYWM6VGF4U2NoZW1lPjxjYmM6SUQ+VkFUPC9jYmM6SUQ+PC9jYWM6VGF4U2NoZW1lPjwvY2FjOkNsYXNzaWZpZWRUYXhDYXRlZ29yeT48L2NhYzpJdGVtPgogICAgPGNhYzpQcmljZT48Y2JjOlByaWNlQW1vdW50IGN1cnJlbmN5SUQ9IkVVUiI+MTAwLjAwPC9jYmM6UHJpY2VBbW91bnQ+PC9jYWM6UHJpY2U+CiAgPC9jYWM6SW52b2ljZUxpbmU+CjwvSW52b2ljZT4=
             */
            xml: string;
            /**
             * @description Optional routing preference. Defaults to `auto` (recommended). With a Test key, the network is always `peppol`.
             * @default auto
             * @example auto
             * @enum {string}
             */
            targetNetwork?: "auto" | "peppol" | "ksef";
            /**
             * Format: byte
             * @description Optional base64-encoded PDF of the invoice. We add it to the UBL invoice before the files that the XML already has, named after the invoice number, such as `ABCD.0001.pdf`. Leave it out when the XML already holds the invoice PDF.
             */
            pdf?: string;
            /** @description Optional supporting documents, such as a work order. We add them to the UBL invoice after the files that the XML already has. At most 10 files, and the invoice can hold at most 10 files in all, `pdf` and the files of the XML included; with `pdf`, at most 10 MB together before base64. */
            attachments?: components["schemas"]["PeppolInvoiceAttachment"][];
        };
        PeppolInvoiceCustomer: {
            /**
             * @description The name of the company.
             * @example Klant A
             */
            name: string;
            /**
             * @description The street and house number.
             * @example Klantweg 10
             */
            street: string;
            /**
             * @description The postal code. Required from a company in the Netherlands to a customer in the Netherlands.
             * @example 3511 AA
             */
            zip?: string | null;
            /**
             * @description The city.
             * @example Utrecht
             */
            city: string;
            /**
             * @description The country as an ISO 3166-1 alpha-2 code.
             * @example NL
             */
            country: string;
            /**
             * @description The company registration number: a KVK number or OIN in the Netherlands, an enterprise number in Belgium.
             * @example 87654321
             */
            companyNumber?: string | null;
            /**
             * @description The VAT number, with its country code. Required with `zeroVatReason` `reverse_charge` or `intra_community`.
             * @example NL000923456B26
             */
            vatNumber?: string | null;
            /**
             * @description The Peppol ID that the invoice goes to, as the scheme and the number. Left out, it is the one that `companyNumber` or `vatNumber` stands for, such as `0106:87654321` for KVK number 87654321.
             * @example 0106:87654321
             */
            peppolId?: string | null;
        };
        PeppolInvoiceLine: {
            /**
             * @description What the line is for. The first row is the name of the item, the rows below it are its description.
             * @example Advies
             */
            description: string;
            /**
             * @description The quantity. Left out, it is 1.
             * @example 2
             */
            quantity?: number;
            /**
             * @description UN/ECE code of the unit, such as `HUR` for an hour, or null for no unit
             * @example HUR
             * @enum {string|null}
             */
            unit?: "HUR" | "DAY" | "WEE" | "MON" | "ANN" | "H87" | "KMT" | "MTR" | "MTK" | "MTQ" | "KGM" | "LTR" | null;
            /**
             * @description The price of one unit in euros, before the discount of the line. Negative on a line that takes an amount off, such as a deposit that you invoiced before.
             * @example 50
             */
            unitPrice: number;
            /**
             * @description The VAT rate, as a percentage. With 0, `zeroVatReason` says why.
             * @example 21
             */
            vatRate: number;
            /**
             * @description A discount on this line, as a percentage.
             * @example 10
             */
            discountPercent?: number | null;
            /**
             * @description A discount on this line, as an amount instead of a percentage. It includes VAT when the prices do.
             * @example 25
             */
            discountAmount?: number | null;
        };
        PeppolInvoiceDetails: {
            /**
             * @description Whether it is an invoice or a credit note. Give all amounts of a credit note as positive amounts.
             * @default invoice
             * @example invoice
             * @enum {string}
             */
            type?: "invoice" | "credit_note";
            /**
             * @description The number of the invoice or credit note. With a Live key you send each number once.
             * @example ABCD.0001
             */
            number: string;
            /**
             * Format: date
             * @description The invoice date.
             * @example 2027-01-15
             */
            issueDate: string;
            /**
             * Format: date
             * @description The day on which it has to be paid. Required when there is an amount to pay, unless you collect it with `payment` `direct_debit`.
             * @example 2027-01-29
             */
            dueDate?: string | null;
            /**
             * Format: date
             * @description The day on which you delivered. Required with `zeroVatReason` `intra_community`.
             * @example 2027-01-14
             */
            deliveryDate?: string | null;
            /**
             * @description The order number or other reference of the customer. Peppol asks for one, so without it the customer gets the number of the invoice as the reference. Required for a Dutch government body, whose Peppol ID starts with `0190:`.
             * @example PO-1
             */
            reference?: string | null;
            /**
             * @description The number of the invoice that a credit note is about. Required on a credit note, and only there.
             * @example ABCD.0001
             */
            creditedInvoice?: string | null;
            /** @description The company that gets the invoice. */
            customer: components["schemas"]["PeppolInvoiceCustomer"];
            /** @description The lines of the invoice. We calculate the totals and VAT. */
            lines: components["schemas"]["PeppolInvoiceLine"][];
            /**
             * @description Whether the prices and discount amounts include VAT. Left out, they do not.
             * @example false
             */
            pricesIncludeVat?: boolean;
            /**
             * @description A discount on the whole invoice, as a percentage.
             * @example 10
             */
            discountPercent?: number | null;
            /**
             * @description A discount on the whole invoice, as an amount instead of a percentage. It includes VAT when the prices do.
             * @example 25
             */
            discountAmount?: number | null;
            /**
             * @description Why the lines with `vatRate` 0 have no VAT. Required when there is such a line. `reverse_charge`: the customer pays the VAT. `intra_community`: goods to a company in another EU country. `export`: goods to a country outside the EU. `exempt`: what you sell is exempt, or your company uses a small business scheme. `zero_rate`: the rate is 0%.
             * @example reverse_charge
             * @enum {string}
             */
            zeroVatReason?: "reverse_charge" | "intra_community" | "export" | "exempt" | "zero_rate";
            /**
             * @description The sentence on the invoice that says why there is no VAT, such as the article of the law. Left out, we use the usual one for `zeroVatReason`. Not with `zero_rate`, which has none.
             * @example Btw verlegd
             */
            zeroVatText?: string | null;
            /**
             * @description How the customer pays: by `transfer` to your `iban`, or by `direct_debit`, when you collect it.
             * @default transfer
             * @example transfer
             * @enum {string}
             */
            payment?: "transfer" | "direct_debit";
            /**
             * @description The IBAN that the customer pays to. Required for a company in the Netherlands when there is an amount to transfer.
             * @example NL91ABNA0417164300
             */
            iban?: string | null;
            /**
             * @description What the customer has to mention with the payment, such as a Belgian structured communication. Left out, it is the number of the invoice. It goes with your `iban`, so not with a direct debit.
             * @example +++090/9337/55493+++
             */
            paymentReference?: string | null;
            /**
             * @description What the customer already paid, including VAT. Only on an invoice.
             * @example 25
             */
            paid?: number | null;
            /**
             * @description A text for the customer on the invoice.
             * @example Bedankt voor uw opdracht.
             */
            note?: string | null;
            /**
             * @description The language of the PDF that we make and of the standard texts. Left out, it is Dutch for a customer in the Netherlands or Belgium and English for any other.
             * @example nl
             * @enum {string}
             */
            language?: "nl" | "en";
        };
        PeppolInvoiceDetailsRequest: {
            /** @description The invoice or credit note, instead of a UBL file in `xml`. We make the UBL. The sender is the company of the API key, with the details from the settings of the app. */
            details: components["schemas"]["PeppolInvoiceDetails"];
            /**
             * Format: byte
             * @description Optional base64-encoded PDF of the invoice for the recipient. Left out, we make one from `details`.
             */
            pdf?: string;
            /** @description Optional supporting documents, such as a work order. At most 9 files, as the PDF of the invoice is one of the 10 that an invoice can hold; with the PDF, at most 10 MB together before base64. */
            attachments?: components["schemas"]["PeppolInvoiceAttachment"][];
        };
        PeppolInvoiceResponseData: {
            /**
             * Format: uuid
             * @description Server-generated submission identifier
             * @example bd9f47f3-7bc4-4760-a1dc-8c33df6496f3
             */
            submissionId: string;
            /**
             * @description Whether the invoice was accepted for sending. `false` only for a repeated request of which the submission is `failed` or `unconfirmed`
             * @example true
             */
            success: boolean;
            /**
             * @description Always `sending` for a new submission. A repeated request with the same `Idempotency-Key` returns the current status of the original submission
             * @example sending
             * @enum {string}
             */
            status: "sending" | "delivered" | "failed" | "unconfirmed";
            /**
             * @description Present when status is `failed` or `unconfirmed`; contains a user-facing reason
             * @example The recipient is not registered with Peppol, or the Peppol ID is incorrect. Please check the recipient Peppol ID and try again.
             */
            errorMessage?: string;
        };
        PeppolInvoiceResponse: {
            data: components["schemas"]["PeppolInvoiceResponseData"];
        };
        ReadInvoiceParty: {
            /**
             * @description The name of the company.
             * @example Klant A
             */
            name: string;
            /**
             * @description The street and house number.
             * @example Parklaan 45
             */
            street: string;
            /**
             * @description The postal code.
             * @example 3561 LM
             */
            zip: string;
            /**
             * @description The city.
             * @example Utrecht
             */
            city: string;
            /**
             * @description The country as an ISO 3166-1 alpha-2 code, or empty when unknown.
             * @example NL
             */
            country: string;
            /**
             * @description The VAT number, with its country code.
             * @example NL000923456B26
             */
            vatNumber: string;
            /**
             * @description The company registration number, such as a KVK number or a Belgian enterprise number.
             * @example 00844444
             */
            companyNumber: string;
            /**
             * @description The Peppol ID, as the scheme and the number. Empty when unknown.
             * @example 0106:00844444
             */
            peppolId: string;
        };
        ReadInvoiceLine: {
            /**
             * @description What the line is for.
             * @example Advies
             */
            description: string;
            /**
             * @description The quantity.
             * @example 2
             */
            quantity: number | null;
            /**
             * @description The unit, as the PDF shows it.
             * @example uur
             */
            unit: string;
            /**
             * @description The price of one unit, before the discount of the line.
             * @example 50
             */
            unitPrice: number | null;
            /**
             * @description The discount on this line, as a percentage.
             * @example null
             */
            discountPercent: number | null;
            /**
             * @description The VAT rate, as a percentage.
             * @example 21
             */
            vatRate: number | null;
            /**
             * @description The amount of the line, after its discount.
             * @example 100
             */
            amount: number | null;
        };
        ReadInvoiceVat: {
            /**
             * @description The VAT rate, as a percentage.
             * @example 21
             */
            rate: number | null;
            /**
             * @description The amount that this VAT is calculated on.
             * @example 100
             */
            base: number | null;
            /**
             * @description The VAT.
             * @example 21
             */
            amount: number | null;
        };
        ReadInvoice: {
            /**
             * @description Whether it is an invoice or a credit note. All amounts of a credit note are positive.
             * @example invoice
             * @enum {string}
             */
            type: "invoice" | "credit_note";
            /**
             * @description The invoice number.
             * @example ABCD.0001
             */
            number: string;
            /**
             * @description The invoice date. As YYYY-MM-DD, or empty when unknown.
             * @example 2027-01-15
             */
            issueDate: string;
            /**
             * @description The day on which it has to be paid. As YYYY-MM-DD, or empty when unknown.
             * @example 2027-01-29
             */
            dueDate: string;
            /**
             * @description The currency as an ISO 4217 code. Only `EUR` can be sent.
             * @example EUR
             */
            currency: string;
            /**
             * @description The reference or order number of the customer, which Dutch government bodies need.
             * @example PO-77
             */
            reference: string;
            /**
             * @description On a credit note, the number of the invoice that it credits.
             * @example
             */
            creditedInvoice: string;
            /** @description The company that sends the invoice, which has to be your own. It cannot be changed: we use the details of your account. */
            supplier: components["schemas"]["ReadInvoiceParty"];
            /** @description The customer. The invoice goes to its `peppolId`. */
            customer: components["schemas"]["ReadInvoiceParty"];
            /**
             * @description Whether the prices of the lines include VAT.
             * @example false
             */
            pricesIncludeVat: boolean;
            /** @description The lines of the invoice. */
            lines: components["schemas"]["ReadInvoiceLine"][];
            /**
             * @description A discount on the whole invoice, as a percentage.
             * @example null
             */
            discountPercent: number | null;
            /**
             * @description A discount on the whole invoice, as an amount.
             * @example null
             */
            discountAmount: number | null;
            /** @description The VAT for each rate, as the PDF shows it. */
            vat: components["schemas"]["ReadInvoiceVat"][];
            /**
             * @description The total without VAT, as the PDF shows it.
             * @example 100
             */
            totalExclVat: number | null;
            /**
             * @description The VAT, as the PDF shows it.
             * @example 21
             */
            totalVat: number | null;
            /**
             * @description The total with VAT, as the PDF shows it. We compare the lines with it.
             * @example 121
             */
            totalInclVat: number | null;
            /**
             * @description What the customer already paid.
             * @example null
             */
            paid: number | null;
            /**
             * @description What the customer still has to pay, as the PDF shows it.
             * @example null
             */
            amountDue: number | null;
            /**
             * @description Why a line has no VAT, or `none`. `intra_community` and `export` cannot be sent from a PDF yet.
             * @example none
             * @enum {string}
             */
            zeroVatReason: "none" | "reverse_charge" | "intra_community" | "export" | "exempt" | "zero_rate";
            /**
             * @description The sentence on the PDF that says why there is no VAT.
             * @example
             */
            zeroVatText: string;
            /**
             * @description How the customer pays.
             * @example transfer
             * @enum {string}
             */
            payment: "transfer" | "direct_debit";
            /**
             * @description The IBAN that the customer pays to.
             * @example NL91ABNA0417164300
             */
            iban: string;
            /**
             * @description The payment reference. Without one, we use the invoice number.
             * @example
             */
            paymentReference: string;
        };
        PeppolPdfTotals: {
            /**
             * @description The total without VAT.
             * @example 100
             */
            exclVat: number;
            /**
             * @description The VAT.
             * @example 21
             */
            vat: number;
            /**
             * @description The total with VAT.
             * @example 121
             */
            inclVat: number;
            /**
             * @description What the customer still has to pay.
             * @example 121
             */
            amountDue: number;
        };
        PeppolPdfProblem: {
            /**
             * @description What is wrong, for your code. New codes can be added: handle a code that you do not know by `blocking`.
             * @example recipient_missing
             * @enum {string}
             */
            code: "number" | "issue_date" | "issue_date_unusual" | "due_date" | "due_before_issue" | "currency" | "supplier_name" | "supplier_country" | "supplier_vat_number" | "customer_name" | "customer_country" | "customer_vat_number" | "customer_vat_number_invalid" | "customer_company_number_invalid" | "lines" | "line_description" | "line_incomplete" | "line_amount" | "total_missing" | "total_excl_vat" | "vat" | "total" | "total_rounding" | "amount_due" | "credit_note_negative" | "zero_vat_reason" | "zero_vat_unsupported" | "iban" | "payment_reference" | "supplier_other" | "supplier_number" | "supplier_details" | "recipient_missing" | "recipient_unconfirmed" | "reference" | "customer_address" | "customer_company_number" | "payment" | "number_twice" | "number_already_sent";
            /**
             * @description Where to solve it, as a path such as `invoice.lines[0].amount`.
             * @example invoice.customer.peppolId
             */
            field: string;
            /**
             * @description The same in English, for a person. The text can change.
             * @example The Peppol ID of the customer is unknown.
             */
            message: string;
            /**
             * @description `true` when the invoice cannot be sent before you solve it, `false` when you only have to look at it.
             * @example true
             */
            blocking: boolean;
        };
        PeppolPdfReview: {
            /** @description The invoice as we read it. Change what is wrong and send it back when you approve. */
            invoice: components["schemas"]["ReadInvoice"];
            /** @description What we calculated from the lines, in euros, and what goes to Peppol. Positive on a credit note too. */
            totals: components["schemas"]["PeppolPdfTotals"];
            /** @description What we found when we checked the invoice. */
            problems: components["schemas"]["PeppolPdfProblem"][];
            /**
             * @description Whether you can approve the invoice as it is.
             * @example true
             */
            canApprove: boolean;
            /**
             * Format: date-time
             * @description Until when you can approve it. After that it is `failed`.
             * @example 2027-01-22T09:30:00.000Z
             */
            expiresAt: string;
        };
        PeppolInvoiceStatusResponseData: {
            /**
             * Format: uuid
             * @description Server-generated submission identifier
             * @example bd9f47f3-7bc4-4760-a1dc-8c33df6496f3
             */
            submissionId: string;
            /**
             * @description `sending`: queued or on its way. `delivered`: the recipient has it. `failed`: not delivered. `unconfirmed`: it may have been delivered, but the network gave no answer or did not confirm it within an hour; it is not sent again automatically. Only for an invoice that you sent as a PDF: `reading`, while we read it, and `awaiting_approval`, while it waits for your approval
             * @example delivered
             * @enum {string}
             */
            status: "reading" | "awaiting_approval" | "sending" | "delivered" | "failed" | "unconfirmed";
            /**
             * @description Only while the status is `sending`: whether the invoice was sent. `true`: the network accepted it and is delivering it, which can still fail. `false`: the network has not confirmed that yet
             * @example true
             */
            sent?: boolean;
            /**
             * @description Present when status is `failed` or `unconfirmed`; contains a user-facing reason
             * @example The recipient is not registered with Peppol, or the Peppol ID is incorrect. Please check the recipient Peppol ID and try again.
             */
            errorMessage?: string;
            /** @description The invoice that we read from the PDF. Only while the status is `awaiting_approval` */
            review?: components["schemas"]["PeppolPdfReview"];
            /**
             * Format: date-time
             * @description When the submission was accepted
             * @example 2026-01-15T09:30:00.000Z
             */
            createdAt: string;
            /**
             * Format: date-time
             * @description When the submission last changed
             * @example 2026-01-15T09:30:12.000Z
             */
            updatedAt: string;
        };
        PeppolInvoiceStatusResponse: {
            data: components["schemas"]["PeppolInvoiceStatusResponseData"];
        };
        PeppolPdfInvoiceResponseData: {
            /**
             * Format: uuid
             * @description Server-generated submission identifier
             * @example bd9f47f3-7bc4-4760-a1dc-8c33df6496f3
             */
            submissionId: string;
            /**
             * @description Whether the invoice was accepted for sending. `false` only for a repeated request of which the submission is `failed` or `unconfirmed`
             * @example true
             */
            success: boolean;
            /**
             * @description Present when status is `failed` or `unconfirmed`; contains a user-facing reason
             * @example The recipient is not registered with Peppol, or the Peppol ID is incorrect. Please check the recipient Peppol ID and try again.
             */
            errorMessage?: string;
            /**
             * @description `reading` for a new PDF and `sending` for one that you approved. A repeated request with the same `Idempotency-Key` returns the current status of the original submission
             * @example reading
             * @enum {string}
             */
            status: "reading" | "awaiting_approval" | "sending" | "delivered" | "failed" | "unconfirmed";
        };
        PeppolPdfInvoiceResponse: {
            data: components["schemas"]["PeppolPdfInvoiceResponseData"];
        };
        PeppolPdfInvoiceRequest: {
            /**
             * Format: byte
             * @description Base64-encoded PDF of one invoice or credit note, at most 5 MB before base64 and 20 pages. The recipient gets it with the invoice.
             */
            pdf: string;
            /**
             * @description The file name that the recipient sees, which ends in `.pdf`. Without it we make one up.
             * @example ABCD.0001.pdf
             */
            filename?: string;
            /**
             * @description Whether to send the invoice as soon as we read it, without your approval. We still do that only when our checks find nothing at all. Otherwise the invoice waits for your approval, as it does by default.
             * @default false
             * @example false
             */
            sendImmediately?: boolean;
        };
        PeppolPdfInvoiceConflict: {
            /**
             * @description Both mean that this request sent nothing.
             * @example not_awaiting_approval
             * @enum {string}
             */
            code: "not_awaiting_approval" | "duplicate_invoice";
            /**
             * @description The same in English, for a person or a log. The text can change, so do not let your code depend on it.
             * @example xml must be base64 encoded
             */
            message: string;
            /** @description The fields with an error, when the input is wrong. */
            errors?: components["schemas"]["ApiFieldError"][];
            /**
             * Format: uuid
             * @description The ID of this request, also in the `x-request-id` header of every answer. Send it to support, so that they can find the request.
             * @example 0b8f5d0e-5c0f-4f3e-9d0a-7f0f1f6a2c11
             */
            requestId?: string;
            /**
             * @deprecated
             * @description The HTTP status, on some errors only. Use the status of the response.
             * @example 400
             */
            statusCode?: number;
            /**
             * @deprecated
             * @description The name of the HTTP status, on some errors only. Use `code`.
             * @example Bad Request
             */
            error?: string;
            /**
             * Format: uuid
             * @description For `duplicate_invoice`: the earlier submission with this invoice number. Absent when it was sent through bulk sending.
             * @example 6c5f0f5e-2f1d-4c8e-9a55-3e1b2a7d9c01
             */
            submissionId?: string;
        };
        PeppolPdfInvoiceProblems: {
            /**
             * @description What went wrong, for your code. A code keeps its meaning, but new codes can be added: handle a code that you do not know by the HTTP status.
             * @example validation_failed
             */
            code: string;
            /**
             * @description The same in English, for a person or a log. The text can change, so do not let your code depend on it.
             * @example xml must be base64 encoded
             */
            message: string;
            /** @description The fields with an error, when the input is wrong. */
            errors?: components["schemas"]["ApiFieldError"][];
            /**
             * Format: uuid
             * @description The ID of this request, also in the `x-request-id` header of every answer. Send it to support, so that they can find the request.
             * @example 0b8f5d0e-5c0f-4f3e-9d0a-7f0f1f6a2c11
             */
            requestId?: string;
            /**
             * @deprecated
             * @description The HTTP status, on some errors only. Use the status of the response.
             * @example 400
             */
            statusCode?: number;
            /**
             * @deprecated
             * @description The name of the HTTP status, on some errors only. Use `code`.
             * @example Bad Request
             */
            error?: string;
            /** @description For `invoice_has_problems`: everything that we found in the invoice, as in `review.problems`. */
            problems?: components["schemas"]["PeppolPdfProblem"][];
        };
        PeppolPdfInvoiceApproval: {
            /** @description The whole invoice as it has to be, when we read something wrong: `review.invoice` with your corrections. Without it, the invoice goes out as we read it. The sender, `supplier`, cannot be changed: what you send there is ignored. */
            invoice?: components["schemas"]["ReadInvoice"];
        };
        PeppolReceivedDocumentSupplier: {
            /** @example Leverancier A */
            name: string | null;
            /** @example NL123456789B01 */
            vatNumber: string | null;
            /**
             * @description The registration number of the company, such as a KVK number.
             * @example 12345678
             */
            companyNumber: string | null;
        };
        PeppolReceivedDocumentUbl: {
            /**
             * @description Downloads the file, without an API key.
             * @example https://api.example.com/v1/peppol/received-documents/q3Vb0y6mS1d8Jt5L/ubl
             */
            url: string;
            /** @example application/xml */
            contentType: string;
        };
        PeppolReceivedDocumentPdf: {
            /**
             * @description Downloads the file, without an API key.
             * @example https://api.example.com/v1/peppol/received-documents/q3Vb0y6mS1d8Jt5L/pdf
             */
            url: string;
            /** @example application/pdf */
            contentType: string;
            /**
             * @description `supplier` for the PDF that came with the document, `generated` for one that we made of it.
             * @example generated
             * @enum {string}
             */
            source: "supplier" | "generated";
        };
        PeppolReceivedDocumentFiles: {
            /** @description The UBL file as the supplier sent it. */
            ubl: components["schemas"]["PeppolReceivedDocumentUbl"];
            /** @description The document as a PDF. */
            pdf: components["schemas"]["PeppolReceivedDocumentPdf"];
            /**
             * Format: date-time
             * @description Until when the links work, and until when you can get the document.
             * @example 2027-02-14T09:42:11.202Z
             */
            expiresAt: string;
        };
        PeppolReceivedDocument: {
            /**
             * @description The ID of the document, a UUID.
             * @example 6f1c2b1e-3a52-4c55-9f6d-2a7f0c9e8b10
             */
            documentId: string;
            /**
             * @example invoice
             * @enum {string}
             */
            type: "invoice" | "credit_note";
            /**
             * @description The number that the supplier gave it.
             * @example ABCD.0001
             */
            number: string | null;
            /**
             * Format: date-time
             * @description When we received it.
             * @example 2027-01-15T09:42:11.202Z
             */
            receivedAt: string;
            /**
             * Format: date
             * @description The date on the document.
             * @example 2027-01-15
             */
            issueDate: string | null;
            /**
             * Format: date
             * @description Until when it can be paid.
             * @example 2027-02-14
             */
            dueDate: string | null;
            /**
             * @description The currency of `total`.
             * @example EUR
             */
            currency: string | null;
            /**
             * @description The total with VAT. The total of a credit note is positive too: `type` tells which it is.
             * @example 121
             */
            total: number | null;
            /** @description Who sent it. */
            supplier: components["schemas"]["PeppolReceivedDocumentSupplier"];
            /** @description The document itself. */
            files: components["schemas"]["PeppolReceivedDocumentFiles"];
        };
        PeppolReceivedDocumentResponse: {
            data: components["schemas"]["PeppolReceivedDocument"];
        };
        PeppolReceivedDocumentListItem: {
            /**
             * @description The ID of the document, a UUID.
             * @example 6f1c2b1e-3a52-4c55-9f6d-2a7f0c9e8b10
             */
            documentId: string;
            /**
             * @example invoice
             * @enum {string}
             */
            type: "invoice" | "credit_note";
            /**
             * @description The number that the supplier gave it.
             * @example ABCD.0001
             */
            number: string | null;
            /**
             * Format: date-time
             * @description When we received it.
             * @example 2027-01-15T09:42:11.202Z
             */
            receivedAt: string;
            /**
             * Format: date-time
             * @description When your software first got this document with an API key; null when it did not.
             * @example null
             */
            fetchedAt: string | null;
        };
        PeppolReceivedDocumentsResponse: {
            /** @description The documents, the last one first. */
            data: components["schemas"]["PeppolReceivedDocumentListItem"][];
            /**
             * @description Send this as `cursor` to get the next page; null on the last page.
             * @example null
             */
            nextCursor: string | null;
        };
        SampleInvoice: {
            /** @example ABCD.0001 */
            number: string;
            /** @example paid */
            status: string;
        };
        SampleInvoicesResponse: {
            data: components["schemas"]["SampleInvoice"][];
        };
        SendInvoiceParams: {
            /**
             * @description A unique value per invoice, such as a UUID, that makes it safe to repeat the request. Test and Live API keys have separate values.
             * @example 3f0c2a9e-6d0b-4a53-9b52-0d5f7f6f3b11
             */
            idempotencyKey?: string;
            /** @description Send one of the two: `details`, with the customer and the lines of the invoice or credit note, or `xml`, with your own UBL invoice in base64. With `xml`, `targetNetwork` is optional and defaults to `auto`, which picks the best supported network of the recipient. Use `peppol` or `ksef` to choose the network yourself. With a Test key, the network is always `peppol`. */
            body: components["schemas"]["PeppolInvoiceDetailsRequest"] | components["schemas"]["PeppolInvoiceRequest"];
        };
        GetStatusParams: {
            /**
             * @description The `submissionId` that you got when you sent the invoice, a UUID.
             * @example bd9f47f3-7bc4-4760-a1dc-8c33df6496f3
             */
            submissionId: string;
        };
        SendPdfParams: {
            /**
             * @description A unique value per invoice, such as a UUID, that makes it safe to repeat the request. Test and Live API keys have separate values.
             * @example 3f0c2a9e-6d0b-4a53-9b52-0d5f7f6f3b11
             */
            idempotencyKey?: string;
            /** @description The PDF in base64. `sendImmediately` is optional and `false` by default. */
            body: components["schemas"]["PeppolPdfInvoiceRequest"];
        };
        ApprovePdfParams: {
            /**
             * @description The `submissionId` that you got when you sent the PDF.
             * @example bd9f47f3-7bc4-4760-a1dc-8c33df6496f3
             */
            submissionId: string;
            /** @description Leave out `invoice`, or the whole body, when the invoice is right. */
            body?: components["schemas"]["PeppolPdfInvoiceApproval"];
        };
        ListReceivedDocumentsParams: {
            /** @description `false` gives only the documents that your software did not get yet, `true` only the others. Leave it out for all. */
            fetched?: boolean;
            /**
             * @description How many documents to return
             * @default 25
             */
            limit?: number;
            /** @description The `nextCursor` of the previous page. Leave it out for the first page, and keep `fetched` the same on every page. */
            cursor?: string;
        };
        GetReceivedDocumentParams: {
            /**
             * @description The `documentId` of the list or the webhook, a UUID.
             * @example 6f1c2b1e-3a52-4c55-9f6d-2a7f0c9e8b10
             */
            documentId: string;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type ApiFieldError = components['schemas']['ApiFieldError'];
export type ApiErrorBody = components['schemas']['ApiErrorBody'];
export type PeppolInvoiceConflict = components['schemas']['PeppolInvoiceConflict'];
export type PeppolInvoiceAttachment = components['schemas']['PeppolInvoiceAttachment'];
export type PeppolInvoiceRequest = components['schemas']['PeppolInvoiceRequest'];
export type PeppolInvoiceCustomer = components['schemas']['PeppolInvoiceCustomer'];
export type PeppolInvoiceLine = components['schemas']['PeppolInvoiceLine'];
export type PeppolInvoiceDetails = components['schemas']['PeppolInvoiceDetails'];
export type PeppolInvoiceDetailsRequest = components['schemas']['PeppolInvoiceDetailsRequest'];
export type PeppolInvoiceResponseData = components['schemas']['PeppolInvoiceResponseData'];
export type PeppolInvoiceResponse = components['schemas']['PeppolInvoiceResponse'];
export type ReadInvoiceParty = components['schemas']['ReadInvoiceParty'];
export type ReadInvoiceLine = components['schemas']['ReadInvoiceLine'];
export type ReadInvoiceVat = components['schemas']['ReadInvoiceVat'];
export type ReadInvoice = components['schemas']['ReadInvoice'];
export type PeppolPdfTotals = components['schemas']['PeppolPdfTotals'];
export type PeppolPdfProblem = components['schemas']['PeppolPdfProblem'];
export type PeppolPdfReview = components['schemas']['PeppolPdfReview'];
export type PeppolInvoiceStatusResponseData = components['schemas']['PeppolInvoiceStatusResponseData'];
export type PeppolInvoiceStatusResponse = components['schemas']['PeppolInvoiceStatusResponse'];
export type PeppolPdfInvoiceResponseData = components['schemas']['PeppolPdfInvoiceResponseData'];
export type PeppolPdfInvoiceResponse = components['schemas']['PeppolPdfInvoiceResponse'];
export type PeppolPdfInvoiceRequest = components['schemas']['PeppolPdfInvoiceRequest'];
export type PeppolPdfInvoiceConflict = components['schemas']['PeppolPdfInvoiceConflict'];
export type PeppolPdfInvoiceProblems = components['schemas']['PeppolPdfInvoiceProblems'];
export type PeppolPdfInvoiceApproval = components['schemas']['PeppolPdfInvoiceApproval'];
export type PeppolReceivedDocumentSupplier = components['schemas']['PeppolReceivedDocumentSupplier'];
export type PeppolReceivedDocumentUbl = components['schemas']['PeppolReceivedDocumentUbl'];
export type PeppolReceivedDocumentPdf = components['schemas']['PeppolReceivedDocumentPdf'];
export type PeppolReceivedDocumentFiles = components['schemas']['PeppolReceivedDocumentFiles'];
export type PeppolReceivedDocument = components['schemas']['PeppolReceivedDocument'];
export type PeppolReceivedDocumentResponse = components['schemas']['PeppolReceivedDocumentResponse'];
export type PeppolReceivedDocumentListItem = components['schemas']['PeppolReceivedDocumentListItem'];
export type PeppolReceivedDocumentsResponse = components['schemas']['PeppolReceivedDocumentsResponse'];
export type SampleInvoice = components['schemas']['SampleInvoice'];
export type SampleInvoicesResponse = components['schemas']['SampleInvoicesResponse'];
export type SendInvoiceParams = components['schemas']['SendInvoiceParams'];
export type GetStatusParams = components['schemas']['GetStatusParams'];
export type SendPdfParams = components['schemas']['SendPdfParams'];
export type ApprovePdfParams = components['schemas']['ApprovePdfParams'];
export type ListReceivedDocumentsParams = components['schemas']['ListReceivedDocumentsParams'];
export type GetReceivedDocumentParams = components['schemas']['GetReceivedDocumentParams'];

/** Every code that the documentation has. The API can add more. */
export type ApiErrorCode =
  | 'account_suspended'
  | 'api_access_required'
  | 'attachments_not_supported_on_ksef'
  | 'attachments_too_large'
  | 'balance_blocked'
  | 'company_details_incomplete'
  | 'company_not_found'
  | 'country_not_found'
  | 'duplicate_attachment'
  | 'duplicate_invoice'
  | 'enterprise_required'
  | 'idempotency_key_reused'
  | 'insufficient_balance'
  | 'insufficient_permission'
  | 'internal_error'
  | 'invalid_api_key'
  | 'invalid_attachment_filename'
  | 'invalid_base64_file'
  | 'invalid_base64_xml'
  | 'invalid_cursor'
  | 'invalid_idempotency_key'
  | 'invalid_json'
  | 'invalid_pdf'
  | 'invalid_ubl_xml'
  | 'invoice_has_problems'
  | 'missing_recipient'
  | 'missing_test_recipient'
  | 'multipart_not_supported'
  | 'no_legal_entity'
  | 'no_production_legal_entity'
  | 'not_awaiting_approval'
  | 'payload_too_large'
  | 'pdf_encrypted'
  | 'pdf_too_large'
  | 'pdf_too_many_pages'
  | 'peppol_registration_mismatch'
  | 'peppol_sending_not_enabled'
  | 'rate_limit_exceeded'
  | 'received_document_not_found'
  | 'signed_ubl_not_supported'
  | 'single_xml_only'
  | 'submission_not_found'
  | 'submission_not_saved'
  | 'supplier_mismatch'
  | 'test_key_required'
  | 'too_many_attachments'
  | 'too_many_open_pdfs'
  | 'unsupported_attachment_type'
  | 'unsupported_media_type'
  | 'usage_invoice_unpaid'
  | 'validation_failed';

/** One of the `problems` of an error. */
export type ApiErrorProblem = PeppolPdfProblem;
