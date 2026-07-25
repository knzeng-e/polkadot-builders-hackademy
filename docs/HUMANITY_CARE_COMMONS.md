# Humanity Care Commons product brief

Humanity Care Commons is the capstone Product built through Product Builders Hackademy.
It is a Products Devnet prototype for portable human identity, privacy-preserving care
coordination and community solidarity.

## Product definition

**Mission:** Humanity is larger than nationality. Care and solidarity should be able to
follow a person across borders while their dignity, privacy and agency remain intact.
Humanity Care Commons explores how communities can coordinate trust and mutual support
without surrendering the relationship to a state-sized registry or private platform.

**Web3 architecture:** Humanity Care Commons is a static Polkadot Product that runs
inside the host. It stores a non-sensitive, user-owned Human Key manifest on Bulletin,
publishes minimal Care Request signals through Statement Store, verifies narrow
clinician attestations through a compact Asset Hub contract and routes Devnet CASH
support through explicit host approval.

The value unlocked by Web3 is practical:

- identity and evidence can remain portable between applications and communities;
- important trust claims can be independently verified instead of hidden in a database;
- shared rules can remain inspectable and continue beyond the original Product team;
- people can coordinate and transfer support directly, with consent at every boundary.

## Product promise

For a person who needs care while relying on an informal support community, Humanity
Care Commons helps make the request credible, organise a private conversation and
mobilise support without forcing the person to publish their medical life or depend on
a private platform database.

The Product does not automate human compassion. It gives people better tools to establish
context, protect sensitive information and act together.

## Main artefacts

| Artefact | Purpose | Public data |
| --- | --- | --- |
| Human Key | Portable profile and consent-scoped evidence manifest | Alias, owner account, consent scope, evidence CIDs |
| Care Request | Minimal public signal that support is needed | Request hash, broad category, amount, status, requester alias |
| Clinician Attestation | Verifier claim that the request is legitimate | Request hash, verifier alias, claim scope, timestamp |
| CASH Support | Host-approved transfer on Products Devnet | Recipient, amount, reason, related request ID |

## Medical attestation model

A doctor or recognised clinician verifier can attest a request only with patient consent.
The public statement should say no more than:

```text
I confirm that request <hash> represents a legitimate care need.
This attestation does not disclose diagnosis, treatment or medical act details.
```

The private material behind the hash can include appointment evidence, treatment context
or family explanation, but it must stay outside public Statement Store channels, Bulletin
documents and contract state.

## Devnet architecture

| Layer | Role in the prototype |
| --- | --- |
| Host | Accounts, permissions, signing, payment approval and communication capability |
| People | Chosen identity, contextual aliases and personhood-aware flows |
| Bulletin | Product bundles and non-sensitive Human Key manifests by CID |
| Statement Store | Expiring presence, Care Request signal and private-message handoff |
| Asset Hub contracts | Compact Care Circle rule: a verifier attests a request hash at most once |
| CASH | Devnet-only support transfer, not real medical coverage |

## Hard boundaries

- Do not store diagnosis, prescriptions, medical notes or private chat transcripts in
  public storage or contract state.
- Do not turn failed personhood checks into denial of care.
- Do not let CASH amount change reputation, priority, Builder Proofs or Epistemon evolution.
- Do not present the Devnet prototype as insurance, medical advice or production health
  coverage.
- Always offer a human appeal path for disputes, false attestations and abuse reports.

## Curriculum mapping

Every phase keeps the same two questions visible: why does this matter for people, and
what capability makes that promise real?

| Phase | Human mission | Technical build |
| --- | --- | --- |
| 00 | Begin with a freedom worth protecting | Product promise and public/private data boundary |
| 01 | Make system truth visible to the person | Truthful boot inside the Polkadot host |
| 02 | Keep identity and authority in the person’s hands | Account ownership and Human Key consent |
| 03 | Replace hidden authority with verifiable evidence | Devnet evidence panel |
| 04 | Make context portable without making private life public | Human Key manifest stored and reloaded by CID |
| 05 | Let communities continue beyond one platform or team | `.dot` publication and bundle verification |
| 06 | Make a narrow trust claim inspectable | Care Circle attestation contract |
| 07 | Treat accessibility, consent and recovery as functionality | Release evidence checklist |
| 08 | Coordinate solidarity without turning care into content | Presence, Care Request, private conversation and CASH support |
