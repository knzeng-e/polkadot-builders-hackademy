# Product Builders Hackademy Roadmap

This roadmap tracks the next product increments for the Product Builders
Hackademy on the Polkadot Products Devnet.

The goal is a guided Web3 learning space where builders gain practical skill,
collect Builder Proofs, evolve their Etymon, help each other, and learn the
culture behind Polkadot: truth-based systems, user agency, resilient public
goods, and products built for humans.

## Product principles

- Teach through concrete product work. Every LAB must say where to run each
  command, what file to edit, what output to expect, and why the step matters.
- Keep proofs meaningful. A Builder Proof is evidence that the learner verified
  something real: a command output, UI state, content ID, address, contract call,
  domain, or live URL.
- Make Etymon progression understandable. Etymon evolution must always map to
  collected Builder Proofs and builder mindset, not arbitrary points.
- Make the Hacker Space useful before it is spectacular. Shared comments,
  presence, help requests, and tips are more important than complex video
  features.
- Separate learning reputation from money. CASH tips can express gratitude, but
  they must never buy reputation or Builder Proofs.
- Prefer Product SDK and host-mediated flows. The Dapp should use the Polkadot
  host for accounts, permissions, payments, messaging, and network access where
  possible.

## Current baseline

- The Hackademy has a core build path, Builder Proofs, Etymon progression, LAB
  cards, community posting UI, and deployment-focused lessons.
- The UI copy has been improved for readability, including sentence-case titles,
  clearer Devnet chain explanations, and more explicit LAB instructions.
- The Community section still needs a shared index. Today, comment bodies can be
  published to Bulletin, but local comment indexes and voting do not yet produce
  a proper multi-user Hacker Space.
- The Etymon model now explains evolution better, but it still needs stronger
  social/reputation signals once peer learning features exist.

## Delivery slices

### Slice A: Shared learning substrate

Make the existing community experience real across users.

Backlog:

- Replace local-only comment indexes with a shared Devnet-backed index.
- Define the public shape of a community post: lesson ID, author, category,
  body CID, optional resource URL, created timestamp, and moderation status.
- Add deterministic loading, empty, error, and retry states for each lesson's
  Community panel.
- Add abuse controls: hide, report, block author locally, and basic rate limits.
- Clarify public posting in the allowance request copy and UI helper text.

Acceptance criteria:

- A post created by one account appears for another account on the same lesson.
- Refreshing the app does not lose the comment index.
- The UI never shows a successful post until the shared index can reload it.
- Public vs private data is clearly signposted before the user publishes.

### Slice B: Presence in the Hacker Space

Add opt-in near-real-time presence so builders can feel that others are learning
with them.

Backlog:

- Add a Hacker Space presence toggle, off by default.
- Publish short-lived signed presence statements with username or alias,
  current lesson, availability, and timestamp.
- Display active builders in the header or sidebar with compact status chips.
- Expire inactive users automatically instead of requiring explicit logout.
- Add local privacy controls: invisible mode, block/mute, and hide exact lesson.

Acceptance criteria:

- A user can opt in and see other active builders within the polling window.
- Users who stop heartbeating disappear after the configured TTL.
- Presence works with an alias even when a verified username is unavailable.
- No precise presence is published before the user opts in.

Implementation note:

- Treat this as "near live", not Discord-grade real time. The Product SDK
  statement store is suitable for small signed ephemeral signals, with TTL and
  polling constraints.

### Slice C: Help requests and peer learning

Turn presence into concrete help.

Backlog:

- Add a contextual "Ask for help" action on every LAB.
- Capture request type: explanation, debugging, brainstorming, review, or
  deployment help.
- Attach context automatically: lesson ID, current LAB, selected language, and
  optional short problem statement.
- Let another builder accept the request and open a private host-mediated chat.
- Add a guided session close: "what changed?", "what did you verify?", and
  "what should the learner do next?"
- Add a lightweight public summary option after the session, opt-in only.

Acceptance criteria:

- A learner can request help from a LAB without leaving the lesson.
- A helper can accept only one active request at a time.
- Private conversation does not leak into public Bulletin posts.
- The learner can convert useful help into a verified learning note.

### Slice D: CASH tips

Add gratitude payments without turning learning into pay-to-win.

Backlog:

- Add `VITE_HACKADEMY_STEWARD_USERNAME=knzeng.01` as deploy-time config.
- Resolve the steward username at runtime before showing a tip sheet.
- Add "Tip the Hackademy steward" in the profile or support surface.
- Add "Tip this builder" on helpful comments and completed help sessions.
- Show recipient username, resolved account, amount, token, and network before
  opening the payment flow.
- Record optional public gratitude separately from the payment itself.

Acceptance criteria:

- No payment starts without explicit user confirmation.
- The resolved recipient is visible before the host payment approval.
- Tips do not affect Builder Proofs, Etymon evolution, or reputation score.
- Failed, cancelled, and completed payments have clear UI states.

### Slice E: Etymon-based reputation

Make social contribution visible without corrupting learning proofs.

Backlog:

- Rename social score to Community Resonance or Builder Signal, not Builder
  Proof.
- Add signed attestations after help sessions: helpful explanation, debugging
  support, deployment support, review quality, and kindness.
- Require mutual completion before a session can produce a social attestation.
- Add anti-gaming rules: no repeated attestations from the same pair in a short
  window, no self-attestation, no CASH-to-score link.
- Display reputation as facets instead of one opaque number.

Acceptance criteria:

- Clicking the Etymon shows Builder Power and Community Resonance separately.
- A user can understand exactly why an Etymon evolved.
- Social attestations are explainable and linked to concrete sessions.
- Money cannot increase reputation.

### Slice F: Live explanation sessions

Add calls only after text help and reputation flows are useful.

Backlog:

- Start with 1:1 call launch from an accepted help request.
- Prefer native Polkadot app calling when available.
- For Dapp-native calls, use WebRTC with explicit TURN/SFU requirements.
- Add pre-call consent, no automatic recording, and visible microphone/camera
  state.
- Add group calls only after 1:1 reliability is proven.

Acceptance criteria:

- A learner can move from an accepted help request into a call intentionally.
- The app degrades to text chat if call setup fails.
- No media capture starts before explicit consent.
- Group calls have a clear infrastructure decision before implementation.

## Technical backlog

| Priority | Item | Area | Dependency | Done when |
| --- | --- | --- | --- | --- |
| P0 | Shared community index | Community | Devnet storage or contract design | Posts reload across accounts |
| P0 | Public/private data model | Safety | Community index | UI labels match storage reality |
| P0 | Presence adapter | Hacker Space | Statement store capability check | Opt-in active users appear and expire |
| P1 | Help request model | Peer learning | Presence | Requests can be accepted and closed |
| P1 | Host chat integration | Peer learning | Messaging capability check | Accepted request opens private conversation |
| P1 | CASH tip adapter | Payments | Username resolution | Steward and peer tips work with confirmation |
| P1 | Etymon detail panel | Learning UX | Builder Proof model | Proofs and social signals are separated |
| P2 | Social attestations | Reputation | Help sessions | Mutual session attestations are visible |
| P2 | Moderation tools | Safety | Community index | Users can hide/report/block |
| P2 | Audio and animation feedback | UX | Proof/evolution events | Feedback is pleasant and respects reduced motion |
| P3 | 1:1 calls | Live help | Help sessions and call strategy | Text sessions can escalate to calls |
| P3 | Group rooms | Live help | SFU/TURN decision | Small group sessions are reliable |

## UX backlog

- Add microcopy to every LAB that names the exact terminal, directory, file, and
  expected verification output.
- Add a "why you are doing this" block before every technical task.
- Add a "proof you collected" recap after every checkpoint.
- Add short sound feedback for proof collected, evolution, help accepted, and
  tip sent, with mute and reduced-motion support.
- Add subtle animation to Etymon evolution and proof collection without shifting
  layout.
- Replace generic CTAs like "Collect Evidence" with context-specific actions:
  "Record this command output", "Save this CID", "Verify this domain", or
  "Confirm this contract call".
- Add reading polish pass for all long paragraphs: bullets for enumerations,
  shorter sentences, consistent sentence case, and no visual glue between
  inline elements.

## Open decisions

- Shared Community storage: contract index, Bulletin manifest, or hybrid model.
- Presence privacy: exact lesson visibility by default or coarse availability
  only.
- Reputation naming: Community Resonance, Builder Signal, or another product
  term.
- Help session identity: alias-only, verified username, or personhood-gated
  helper mode.
- Calls: native app handoff first, Dapp-native WebRTC first, or both behind a
  capability check.
- Steward config: env-only username, hardcoded fallback, or deployment form.

## Suggested next implementation order

1. Build the shared Community index and clean public/private posting semantics.
2. Add opt-in presence with aliases and expiry.
3. Add contextual help requests and private text sessions.
4. Add CASH tipping for steward and peer gratitude.
5. Add Etymon detail improvements for Builder Power vs Community Resonance.
6. Add social attestations.
7. Prototype calls after the text-based help loop is working.

This order keeps the product useful at every step and avoids making video,
payments, or reputation carry the experience before the learning substrate is
reliable.
