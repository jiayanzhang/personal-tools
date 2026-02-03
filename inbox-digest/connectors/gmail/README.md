# Gmail Readonly Connector

This connector authenticates to Gmail using OAuth **readonly** scope and fetches recent messages,
normalizing them into `EmailItem` for `inbox-digest`.

## Security
- Scope is **strictly** `gmail.readonly`.
- Tokens are stored locally (not committed).
- No send/delete/modify operations.

## Setup
Set env vars:
- `GMAIL_CLIENT_ID`
- `GMAIL_CLIENT_SECRET`

First run will open a browser for consent.
