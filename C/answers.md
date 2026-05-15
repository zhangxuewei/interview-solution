# C. Xero API Answers

## C1. How to prove Xero API connection works before checking invoices

- Call the lightweight `/connections` or `/organisation` endpoint.
- Verify 200 OK status and valid JSON response.
- Confirm authentication token is valid and not expired.

## C2. If /connections works but GET /Invoices fails

- Check **scopes/permissions** (need `invoices` read scope).
- Verify **tenant ID** is correctly set in headers.
- Check **rate limits** (429) or IP restrictions.
- Inspect request body/params for invalid filters.
- Confirm API version header (`Xero-API-Version`).

## C3. Endpoint to check invoices

- `GET /Invoices`

## C4. How to check one specific invoice

- `GET /Invoices/{InvoiceID}`
- Or filter: `GET /Invoices?InvoiceNumber=INV-123`

## C5. If invoice API returns 429 (rate limited)

- Implement **exponential backoff** (retry after increasing delays).
- Respect `Retry-After` header.
- Queue requests on backend to avoid flooding.
- Log 429 events for monitoring.
