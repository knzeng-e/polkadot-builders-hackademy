# Community shared index activation

This runbook activates the Community panel as a real shared Hacker Space on the
Polkadot Products Devnet.

The frontend already supports two modes:

- **Local recovery index**: comment bodies are uploaded to Bulletin, but the
  lesson index lives only in this browser.
- **Shared Devnet index**: comment bodies are uploaded to Bulletin and the
  `@tutorial/community` contract stores the lesson index, CID pointer and
  upvote count so another account can reload them.

The Product must not be considered socially live until the second mode is active.

## Before you start

Run every command from the repository root, the folder containing `package.json`
and `cdm.json`.

You need:

- Node.js 22 or newer.
- The CDM CLI available as `cdm`.
- A saved CDM Devnet deploy account that can deploy contracts on Asset Hub.
- Bulletin storage allowance for the signer.

Check the local app still builds before deploying contracts:

```sh
npm run build
```

The Vite warning about large Polkadot metadata chunks is expected. It is not a
deployment blocker.

Check the CDM toolchain:

```sh
npm run contracts:setup
```

This expands to:

```sh
cdm setup --check
```

Before deploying, confirm the exact CDM account, Asset Hub balance and Bulletin
allowance:

```sh
npm run contracts:account
```

This expands to:

```sh
cdm account bal -n devnet
```

If no Devnet account is configured, create or import one with CDM first:

```sh
cdm init -n devnet
# or
cdm account set -n devnet --mnemonic "<12 or 24 words>"
```

Then fund the account on Devnet Asset Hub, map it for `pallet-revive`, and grant
Bulletin storage authorization:

```sh
cdm account map -n devnet
cdm account bal -n devnet
```

## 1. Build the Community contract

Run:

```sh
npm run contracts:build
```

This expands to:

```sh
cdm build -n devnet
```

Expected result:

- CDM prints per-contract build progress, not only a single `Root:` line.
- The build emits a PolkaVM bytecode artifact and an ABI artifact.

Important: `cdm build` can exit `0` in a directory with no Rust workspace while
printing only `Root: ...`. That is not a successful contract build. A deployable
CDM package needs a root `Cargo.toml` and a contract `Cargo.toml` with
`[package.metadata.cdm] package = "@tutorial/community"`.

## 2. Deploy and register the Community contract

Run:

```sh
npm run contracts:deploy
```

This expands to:

```sh
cdm deploy -n devnet
```

Use `cdm` for contract deployment. The deploy command builds, publishes metadata
to Bulletin, instantiates the contract on Asset Hub and registers the package in
the CDM registry.

Expected result:

- The package name `@tutorial/community` is registered in the Devnet CDM
  registry.
- The deploy output includes contract rows, metadata CIDs and explorer links.

`cdm deploy` does not update the frontend’s `cdm.json`. Install the package after
deploying.

## 3. Install the package into `cdm.json`

Run:

```sh
npm run contracts:install
```

This expands to:

```sh
cdm install @tutorial/community -n devnet
```

Expected result:

- `cdm.json` is updated for the frontend.
- `contracts["@tutorial/community"].address` is a `0x` H160 address.
- `contracts["@tutorial/community"].version` is present.
- `contracts["@tutorial/community"].abi` is a non-empty array.
- `contracts["@tutorial/community"].metadataCid` is present.

## 4. Verify `cdm.json`

Run:

```sh
npm run verify:community
```

Expected success output:

```text
Community shared index verification
===================================
✔ @tutorial/community is listed in cdm.json dependencies as ...
✔ @tutorial/community is listed in cdm.json contracts.
✔ Contract source exists at contracts/community/lib.rs.
✔ CDM Cargo workspace root exists at Cargo.toml.
✔ @tutorial/community has a CDM package manifest at contracts/community/Cargo.toml.
✔ Shared Community contract address: 0x...
✔ Installed contract version: ...
✔ ABI is present with ... entries.

✔ Community shared index is configured.
```

If the command fails, the app will remain in **Local recovery index** mode.

## 5. Rebuild and redeploy the Product

After `cdm.json` contains the address and ABI, rebuild:

```sh
npm run build
```

Then deploy the static Product using the project’s normal Devnet publishing
flow. The published bundle must include the updated `cdm.json`; otherwise users
will still see Local recovery mode.

## 6. Cross-account smoke test

Use two different accounts, or two browser profiles connected to different
accounts inside a supported Polkadot host.

1. Open a lesson and expand **Community**.
2. Confirm the badge says **Shared index**.
3. With Account A, post a short non-sensitive message, for example:

   ```text
   Shared index smoke test from Account A.
   ```

4. With Account B, open the same lesson and refresh the Community panel.
5. Confirm Account B sees Account A’s post with a `shared` source badge.
6. With Account B, upvote the post.
7. Refresh with Account A and confirm the upvote count changed.

Acceptance criteria:

- The post survives a reload.
- The post appears for another account.
- Upvotes are signed and reflected after reload.
- The UI never asks learners to publish secrets, medical details or private
  support transcripts.

## Troubleshooting

### The UI still says Local recovery index

Run:

```sh
npm run verify:community
```

The most common cause is that `cdm.json` still has an empty address or no ABI for
`@tutorial/community`.

### `cdm build` prints only `Root: ...`

That is not a successful build. It means CDM did not find a Rust workspace to
build. Add a root `Cargo.toml` and a contract package manifest under
`contracts/community/Cargo.toml`, or scaffold a reference project with:

```sh
cdm template shared-counter /tmp/cdm-reference
```

Then adapt the package metadata and contract source to `@tutorial/community`.

### The post uploads but the shared index does not reload it

The frontend intentionally treats that as a failure. The body may already exist
on Bulletin, but the Product should not claim a shared Community post until the
contract index can query the CID back.
