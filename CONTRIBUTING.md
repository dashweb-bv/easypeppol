# Contributing

Did you find a problem, or do you miss something? [Open an issue](https://github.com/dashweb-bv/easypeppol/issues). Never put an API key, an invoice or details of a customer in it.

The files in `src/generated` are generated outside this repository, the types and methods from the [OpenAPI description](https://api.budgetinvoice.com/docs/peppol) of the API. A change there would be lost, so describe it in an issue. You can send a pull request for the other files. We take it over by hand, and it comes back here with the next version.

You need Node.js 22.12 or later:

```sh
npm install
npm run check
```

This builds the package and runs the tests against a server on your own computer. They send nothing to the API.
