# Product Builders Hackademy Roadmap

This roadmap tracks the next product increments for Product Builders Hackademy on
the Polkadot Products Devnet.

The goal is a guided Web3 learning space where builders gain practical skill,
collect Builder Proofs, evolve their Epistemon, help each other, and learn the
culture behind Polkadot: truth-based systems, user agency, resilient public goods,
and products built for humans.

## Product principles

- Teach through concrete product work. Every LAB must say where to run each
  command, what file to edit, what output to expect, and why the step matters.
- Keep proofs meaningful. A Builder Proof is evidence that the learner verified
  something real: a command output, UI state, CID, address, contract call, domain
  or live URL.
- Make Epistemon progression understandable. Epistemon evolution maps to collected
  Builder Proofs and builder mindset, not arbitrary points.
- Make the Hacker Space useful before it is spectacular. Shared comments,
  presence, help requests and gratitude flows matter before complex video rooms.
- Separate learning reputation from money. CASH can express support or gratitude,
  but must never buy reputation, Builder Proofs or care priority.
- Prefer Product SDK and host-mediated flows for accounts, permissions, payments,
  messaging and network access.

## Current baseline

- The Hackademy now follows one product thread: **Humanity Care Commons**.
- Learners build a Human Key, Care Circle attestation model, launch flow, private
  conversation boundaries and consent-based CASH support.
- Builder Proofs, Builder Power and Epistemon evolution are connected to verified
  practice.
- Community comment bodies are stored as public Bulletin CIDs.
- The Community panel has a contract-ready adapter: when `cdm.json` contains a
  deployed `@tutorial/community` address and ABI, the UI reads/writes the shared
  Devnet index. Until then, it clearly labels the device-local recovery index and
  shows maintainer activation commands.

## Delivery slices

### Slice A: Shared learning substrate

Make the Community panel real across users.

Status: adapter, CDM activation workflow and deployable Community CDM workspace
implemented; live contract deployment and cross-account verification pending.

Backlog:

- [x] Define the public shape of a community post: lesson ID, author, category,
  body CID, optional resource URL, created timestamp and moderation status.
- [x] Add deterministic loading, empty, error and retry states.
- [x] Clarify public vs private data before posting.
- [x] Add contract-ready adapter for `@tutorial/community`.
- [x] Add maintainer CDM activation commands, runbook and `cdm.json` verifier.
- [x] Replace the former flat `contract/community.rs` source with a deployable
  CDM Cargo package at `contracts/community`.
- [ ] Deploy/install the Community contract so `cdm.json` includes address and ABI.
- [ ] Confirm a post created by one account reloads for another account.
- [ ] Add hide/report/block controls and rate-limit copy.

Acceptance criteria:

- A post created by one account appears for another account on the same lesson.
- Refreshing the app does not lose the shared index.
- The UI never shows a successful shared post until the contract index can reload it.
- Public vs private data is clearly signposted before the user publishes.

### Slice B: Presence in the Hacker Space

Add opt-in near-real-time presence so builders feel that others are learning with
them.

Backlog:

- Add a Hacker Space presence toggle, off by default.
- Publish short-lived signed presence statements with alias, availability and
  timestamp.
- Display active builders in the header or sidebar with compact status chips.
- Expire inactive users automatically after the configured TTL.
- Add privacy controls: invisible mode, block/mute and hide exact lesson.

### Slice C: Help requests and peer learning

Turn presence into concrete help.

Backlog:

- Add a contextual “Ask for help” action on every LAB.
- Capture request type: explanation, debugging, brainstorming, review or deployment
  help.
- Attach lesson context automatically.
- Let another builder accept one active request at a time.
- Keep private conversation out of public Bulletin and public Statement Store data.
- Add a guided session close-out and optional public learning summary.

### Slice D: CASH support and gratitude

Add support payments without turning learning or care into pay-to-win.

Backlog:

- Resolve the Hackademy steward username at runtime.
- Add consent copy before every CASH transfer.
- Add support entry points for attested Care Requests and gratitude entry points for
  useful comments/help sessions.
- Show recipient, amount, token and network before host approval.
- Ensure CASH never affects Builder Proofs, Epistemon evolution, reputation or care
  priority.

### Slice E: Community Resonance

Make social contribution visible without corrupting learning proofs.

Backlog:

- Display Builder Power and Community Resonance separately.
- Add signed attestations after help sessions.
- Require mutual completion before a social attestation.
- Prevent self-attestation, repeated pair farming and CASH-to-score links.
- Display reputation as explainable facets, not one opaque number.

### Slice F: Live explanation sessions

Add calls only after text help and reputation flows are useful.

Backlog:

- Start with 1:1 call launch from an accepted help request.
- Prefer native Polkadot app calling when available.
- For Dapp-native calls, use WebRTC with explicit TURN/SFU requirements.
- Add pre-call consent, no automatic recording and visible microphone/camera state.
- Add group calls only after 1:1 reliability is proven.

## Suggested next implementation order

1. Run the Community activation flow, deploy/install the contract and verify
   cross-account comment reloads.
2. Add opt-in presence with aliases and expiry.
3. Add contextual help requests and private text sessions.
4. Add CASH support/gratitude flows.
5. Add Community Resonance in the Epistemon detail page.
6. Add social attestations.
7. Prototype calls after the text-based help loop is working.
