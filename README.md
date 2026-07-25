# Product Builders Hackademy

A source-checked, interactive “zero to hero” course for building useful Products on the
[Polkadot Products Devnet](https://docs.polkadotcommunity.foundation/).

The course follows one continuous capstone, **Build Log**. Learners connect an account,
read live network state, persist content, publish at a `.dot` name, add a PolkaVM rule,
and finish with an evidence-based launch review.

> [!WARNING]
> The Products Devnet is a public developer preview. Tokens have no real value, services
> can change or reset, and this repository is a learning reference rather than audited
> production software.

## The learning journey

| Phase | Capability | Observable result |
| --- | --- | --- |
| 00 · Enter the Devnet | Understand Product → host → network | A scoped Product promise and architecture map |
| 01 · Boot your Product | Initialise the Product SDK in a host | A truthful loading, ready, and unsupported-host flow |
| 02 · Connect a Human | Request and select a host account | Rejection, retry, and account switching all work |
| 03 · Read the Network | Query typed Asset Hub state | Live Devnet evidence with recovery from failure |
| 04 · Give it Memory | Store and fetch Build Log data | A CID-backed entry survives a reload |
| 05 · Put it on the Map | Register a name and publish | The same verified bundle opens at a `.dot` name |
| 06 · Make it Programmable | Deploy and call a contract | Two accounts observe the same shared rule |
| 07 · Launch for People | Test the complete journey | A new tester reaches the outcome without verbal help |

Two depths share the same finish line:

- **Core Build** — about 2.5 hours and 8 hands-on checkpoints.
- **Hero Path** — about 4 hours and 16 lessons, including architecture, trust,
  privacy, failure semantics, identity, personhood, CASH, and messaging horizons.

You can switch tracks without losing progress.

## Start here

### Prerequisites

- Node.js 22 or newer
- npm or Bun
- A supported Polkadot host for real accounts, signing, chain calls, and Bulletin reads
- The Product deployment tools when you are ready to publish

Run the repository setup first:

```bash
./setup.sh
npm run dev
```

Open the local URL shown by Vite. In a normal browser, the academy uses development
accounts so the interface can be explored. Network-backed checkpoints need a supported
host; the course explains that boundary instead of hiding it.

Create a production bundle with:

```bash
npm run build
```

## How each lesson works

Every lesson follows the same learning loop:

1. **Orient** — understand the user outcome and architecture boundary.
2. **Inspect** — read a small, current API example and the relevant failure modes.
3. **Build** — add one capability to the capstone.
4. **Verify** — produce observable evidence, not only a successful compilation.
5. **Explain** — record why the implementation is trustworthy enough for this stage.

AI prompts are intentionally framed as a learning coach. They ask for assumptions,
trade-offs, debugging hypotheses, and review criteria before code generation.

## Technical model

A Product is a static web application running inside a Polkadot host. The host owns the
account and permission boundary; the frontend never handles seed phrases.

The Devnet exposes three specialised chains:

- **Asset Hub** — contracts, assets, balances, and `.dot` naming.
- **People / Individuality** — usernames, identity, and personhood signals.
- **Bulletin** — Product bundles and content-addressed application data.

The application uses the current umbrella package and explicit Devnet configuration:

| Layer | Implementation |
| --- | --- |
| UI | React 19, TypeScript, Vite 8 |
| Product APIs | `@parity/product-sdk` subpath imports |
| Typed metadata | `@parity/product-sdk-descriptors` |
| Accounts | Host `SignerManager`; development provider outside the host |
| Course state | Bulletin-backed JSON with a local CID pointer |
| Contracts taught | Solidity-shaped ABI, PolkaVM, `pallet-revive`, CDM |
| Publishing taught | `pad`, `dotns`, and explicit `--env devnet` |

## Progress and the learning artefact

Course progress is associated with the selected Product account. The progress JSON is
uploaded to Bulletin and the latest CID is retained locally under
`tutorial-progress:<address>`. The UI updates immediately; if persistence is unavailable,
the current learning session remains usable and the next checkpoint can be retried.

Completing lessons also evolves an **Epistemon**, a deterministic visual learning
artefact. It is a progress signal, not a financial product, not marketed as an NFT, and
has no monetary value.

The Rock Paper Scissors screen remains available from the first lab as a small Product
fixture to inspect account and persistence behaviour. It is no longer the curriculum’s
subject.

## Publish on the Products Devnet

The academy teaches the official distribution path:

1. Build the static bundle.
2. Map and fund the required Devnet accounts.
3. Authorise Bulletin storage.
4. Register a `.dot` name with `dotns --env devnet`.
5. Publish with `pad --env devnet`.
6. Resolve the name and verify the returned content identifier.

Contracts use CDM with the explicit `devnet` network. Consult the current guides before
publishing because the Devnet is evolving:

- [Developer quickstart](https://docs.polkadotcommunity.foundation/getting-started/developers/)
- [Build and publish](https://docs.polkadotcommunity.foundation/guides/build-and-publish/)
- [Register a `.dot` name](https://docs.polkadotcommunity.foundation/guides/register-a-dot-name/)
- [Deploy contracts with CDM](https://docs.polkadotcommunity.foundation/guides/deploy-contracts-cdm/)

This repository can also be handed to the Playground wrapper with `pg deploy`; `pg` and
`playground` are aliases for the same tutorial CLI.

## Project map

```text
src/
  tutorial/
    curriculum.tsx       Eight phases, sixteen Hero Path lessons
    progress.ts          Load/save course progress
    community.ts         Bulletin content plus the current local index
    types.ts             Curriculum and progress contracts
  components/
    TutorialShell.tsx    Track switcher, progress, sidebar, lesson pane
    LessonView.tsx       Concept, code, lab, AI coach, resources
    LabCard.tsx          Hands-on steps and evidence checkpoint
    diagrams/            Accessible architecture diagrams
  pages/
    Landing.tsx          Journey and track selection
    SoloGame.tsx         Small Product inspection fixture
    Collection.tsx       Non-financial learning artefact view
  academy.css            Editorial academy design and responsive states
  utils.ts               Devnet signer, storage, and sample helpers
  App.tsx                Application navigation and account context
contract/                Existing experimental contract examples
docs/levels/             Playground’s four-level host tutorial guides
```

## Add or revise a lesson

Lessons live in `src/tutorial/curriculum.tsx` and use the following contract:

```tsx
{
  id: "stable-lesson-id",
  title: "A user-facing title",
  duration: "18 min",
  track: "both", // "both" | "fast" | "deep"
  kind: "build", // "orient" | "build" | "explain" | "launch"
  objective: "One observable learning outcome.",
  concept: <p>Plain-language explanation.</p>,
  diagram: <AccessibleDiagram />,
  code: { language, filename, snippet },
  deepDive: <p>Trust, architecture, or product trade-offs.</p>,
  lab: { title, file, steps, checkpoint, demo? },
  aiTips: [{ type, title, rationale, prompt }],
  resources: [{ title, url, type, description }],
}
```

Before adding content:

- prefer official Devnet documentation and primary repositories;
- use the current umbrella SDK imports;
- make the environment explicit;
- describe rejection, unavailable-host, and network-failure states;
- end with evidence a learner can observe or reproduce.

## Sources of truth

- [Products Devnet documentation](https://docs.polkadotcommunity.foundation/)
- [Product SDK repository](https://github.com/paritytech/product-sdk)
- [Polkadot application development docs](https://docs.polkadot.com/apps/)
- [Polkadot Hub reference](https://docs.polkadot.com/reference/polkadot-hub/)
- [Parity Technologies repositories](https://github.com/paritytech)

## License

GPL-3.0-only — see [LICENSE](LICENSE).
