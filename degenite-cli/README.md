# degenite-cli (community, unofficial)

A minimal command-line client built on top of `degenite-sdk` for scripting
against a DEGENITE-compatible trading API from your terminal.

## Setup

```bash
npm install
export DEGENITE_API_URL=https://your-instance.example.com
```

Or create a `.degeniterc` file:

```json
{ "baseUrl": "https://your-instance.example.com" }
```

## Commands

```bash
degenite login <walletAddress> <base58Signature> <nonce>
degenite positions
degenite buy <chain> <tokenAddress> <sizeSol>
degenite sell <tokenAddress>
```

## Scope & disclaimer

This is an unofficial, community-maintained CLI. It contains no trading
strategy or risk logic of its own — every command is a thin wrapper over the
target API's public HTTP endpoints. Trades you submit are real requests to
whatever backend you point `DEGENITE_API_URL` at; use with care.
