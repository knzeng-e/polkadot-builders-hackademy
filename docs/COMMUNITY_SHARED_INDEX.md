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
- The Playground CLI available as `pg`.
- A logged-in Product signer that can deploy contracts on the Products Devnet.
- Bulletin storage allowance for the signer.

Check the local app still builds before deploying contracts:

```sh
npm run build
```

The Vite warning about large Polkadot metadata chunks is expected. It is not a
deployment blocker.

## 1. Deploy the Community contract

Run:

```sh
npm run contracts:deploy
```

This expands to:

```sh
pg contract deploy --signer phone
```

Use this path for the Hackademy because it deploys/registers CDM contracts with
the same Product signer flow used by the Playground tooling. Do not use `dm`;
this checkout has `cdm` and `pg`, and `pg` is the supported Product deployment
wrapper here.

Expected result:

- `cdm.json` is updated.
- `contracts["@tutorial/community"].address` is a `0x` H160 address.
- `contracts["@tutorial/community"].version` is present.
- `contracts["@tutorial/community"].abi` is a non-empty array.

If the command exits without changing `cdm.json`, the contract was not installed
for the frontend yet. Do not publish the Product as shared until the verification
step passes.

## 2. Verify `cdm.json`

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
✔ Contract source exists at contract/community.rs.
✔ Shared Community contract address: 0x...
✔ Installed contract version: ...
✔ ABI is present with ... entries.

✔ Community shared index is configured.
```

If the command fails, the app will remain in **Local recovery index** mode.

## 3. Rebuild and redeploy the Product

After `cdm.json` contains the address and ABI, rebuild:

```sh
npm run build
```

Then deploy the static Product using the project’s normal Devnet publishing
flow. The published bundle must include the updated `cdm.json`; otherwise users
will still see Local recovery mode.

## 4. Cross-account smoke test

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

### `pg status` hangs

Do not use `pg status` as the activation gate. It may block while gathering host
or network state. The reliable local gate for the frontend is:

```sh
npm run verify:community
```

### The post uploads but the shared index does not reload it

The frontend intentionally treats that as a failure. The body may already exist
on Bulletin, but the Product should not claim a shared Community post until the
contract index can query the CID back.
