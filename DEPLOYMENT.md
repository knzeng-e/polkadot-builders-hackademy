# Deploying The Product Builders Hackademy

This app is published as a static Product on the Polkadot Products Devnet. The
frontend is uploaded to Bulletin storage, then a `.dot` name is pointed at that
content.

The current Product identity in `src/utils.ts` is:

```text
polkadot-builders-hackademy42.dot
```

Keep the deploy domain and `PRODUCT_ID` identical. The shorter
`polkadot-builders-hackademy.dot` is already owned by another account on Devnet,
so this repo must not deploy against that name unless the deploy mnemonic belongs
to the owner.

## Prerequisites

- Node.js 22+
- `pad`
- `dotns`
- A funded Devnet account with Bulletin storage allowance
- `MNEMONIC` set to the deploying account mnemonic

```sh
export MNEMONIC="<your 12 or 24 word devnet mnemonic>"
export DOTNS_MNEMONIC="$MNEMONIC"
```

## Build

```sh
npm install
npm run build
```

A Vite warning about chunks larger than 500 kB is expected because the Product
SDK includes chain metadata. It is not a deploy blocker.

## Preflight

```sh
dotns account address
dotns account map --env devnet
dotns account info --env devnet
dotns lookup name polkadot-builders-hackademy42 --env devnet
dotns content view polkadot-builders-hackademy42 --env devnet
```

If `lookup name` says the domain is owned by a different account, choose a new
name and update `PRODUCT_ID` before publishing. Registry ownership is permanent.

## Publish

```sh
pad ./dist polkadot-builders-hackademy42.dot --env devnet --mnemonic "$MNEMONIC"
```

The expected app URL is:

```text
https://polkadot-builders-hackademy42.dev-dot.li
```

Verify the published content:

```sh
dotns content view polkadot-builders-hackademy42 --env devnet
```

## If The Domain Is Already Owned

The deploy account printed by `pad` must match the domain owner. For example,
this failure means the signer cannot update that name:

```text
Domain polkadot-builders-hackademy.dot is already owned by 0xe3e3...
```

Use a domain owned by your signer, or register a new unique name and update
`PRODUCT_ID` in `src/utils.ts` to match it exactly.

## Contracts

CDM is only needed when deploying smart contracts. The current frontend publish
does not require `cdm install` or `cdm deploy`.
