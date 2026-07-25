import type { TutorialModule } from "./types.ts";
import ProductDevnetStack from "../components/diagrams/ProductDevnetStack.tsx";
import SignerFlow from "../components/diagrams/SignerFlow.tsx";
import ContentAddressed from "../components/diagrams/ContentAddressed.tsx";

const DOCS = "https://docs.polkadotcommunity.foundation";
const SDK_REPO = "https://github.com/paritytech/product-sdk";

export const modules: TutorialModule[] = [
    {
        id: "enter",
        number: "00",
        title: "Enter the Devnet",
        icon: "◎",
        kicker: "Orient",
        outcome: "Explain where a Product runs and which network service owns each responsibility.",
        accent: "#e6007a",
        principle: (
            <>
                Start with a human freedom worth protecting. Humanity Care Commons exists so identity,
                care and solidarity can travel across borders without a platform owning the relationship.
                Decentralisation earns its place only when it expands that agency.
            </>
        ),
        lessons: [
            {
                id: "product-mental-model",
                title: "See the whole Product",
                duration: "8 min",
                track: "both",
                kind: "orient",
                objective: "Draw the Product → host → network path without using blockchain jargon.",
                concept: (
                    <>
                        <p>
                            A <strong>Product</strong> is a normal static web application that runs inside a
                            Polkadot host. The host supplies accounts, permissions, signing and network access;
                            your frontend stays focused on the experience.
                        </p>
                        <p>The Products Devnet combines three specialised chains:</p>
                        <ul className="concept-list concept-list--chains">
                            <li>
                                <strong>Asset Hub</strong>
                                <span>Contracts, assets and <code>.dot</code> names.</span>
                            </li>
                            <li>
                                <strong>People</strong>
                                <span>Identity and personhood signals.</span>
                            </li>
                            <li>
                                <strong>Bulletin</strong>
                                <span>Application bundles and content-addressed data.</span>
                            </li>
                        </ul>
                        <div className="lesson-callout lesson-callout--pink">
                            <strong>Course outcome:</strong> by the end, a person can open your Product at a
                            memorable <code>.dot</code> name, create a Human Key manifest, reload it, and
                            verify a Care Circle support rule.
                        </div>
                    </>
                ),
                diagram: <ProductDevnetStack />,
                lab: {
                    title: "Write your one-sentence Product promise",
                    purpose: (
                        <>
                            Tie every later SDK, storage and contract decision to one human outcome. This
                            prevents “using blockchain” from becoming the goal by itself.
                        </>
                    ),
                    prerequisites: [
                        <>Create a scratch file named <code>PRODUCT-NOTES.md</code> in the repository root, or use paper.</>,
                        <>Use the Humanity Care Commons capstone unless you already have an equally small Product idea.</>,
                    ],
                    steps: [
                        {
                            where: "PRODUCT-NOTES.md · Product intent",
                            action: <>Name one concrete person or role you want to help, such as “a traveller who needs trusted community support for urgent care”.</>,
                            expected: <>One audience narrow enough that you could interview a real person.</>,
                        },
                        {
                            where: "PRODUCT-NOTES.md · Product promise",
                            action: (
                                <>
                                    Complete: <code>For [person], my Product helps [outcome] without [central dependency].</code>
                                    {" "}Example: <code>For a community member seeking care, Humanity Care Commons coordinates trusted support without exposing medical details to a platform.</code>
                                </>
                            ),
                            expected: <>A sentence that names both user value and the dependency being removed.</>,
                        },
                        {
                            where: "PRODUCT-NOTES.md · Data",
                            action: <>Write the smallest public record needed for that promise: public alias, consent scope, request hash, attestation status and timestamp.</>,
                            expected: <>A short field list with no diagnosis, private messages, seed phrases or unnecessary identity data.</>,
                        },
                        {
                            where: "Browser · systems sample",
                            action: <>Open the Rock Paper Scissors sample below and play one round. Observe the account, user action and changing result state; do not treat the game as the capstone.</>,
                            expected: <>You can point to the three reusable Product boundaries that Humanity Care Commons will replace with its own domain logic.</>,
                        },
                    ],
                    checkpoint: "You have one audience, one outcome and one piece of persistent data.",
                    demo: {
                        id: "rps-game",
                        label: "Inspect the RPS systems sample",
                        purpose: (
                            <>
                                The game is a compact diagnostic Product: one obvious action produces state
                                immediately, so account, persistence and shared-rule changes are easy to see.
                                You are studying its boundaries, then applying them to Humanity Care Commons.
                            </>
                        ),
                        observe: [
                            <>The host supplies an account without exposing a private key.</>,
                            <>A user action creates data whose storage location can be changed and verified.</>,
                            <>A simple rule can move from local JavaScript to shared contract logic later.</>,
                        ],
                    },
                },
                aiTips: [
                    {
                        type: "understand",
                        title: "Pressure-test the Product promise",
                        rationale: "A narrow promise keeps every technical choice tied to user value.",
                        prompt: `Act as a product coach. My Polkadot Product idea is: "[paste promise]". Identify the user, the outcome, the trust assumption removed, and the smallest useful version I can build in two hours. Ask me one hard question before suggesting features.`,
                    },
                ],
                resources: [
                    {
                        title: "Polkadot Products Devnet",
                        url: `${DOCS}/`,
                        type: "docs",
                        description: "Official entry point for users, developers, architecture and reference.",
                    },
                    {
                        title: "The Devnet network",
                        url: `${DOCS}/architecture/network/`,
                        type: "docs",
                        description: "Asset Hub, People and Bulletin in one topology.",
                    },
                ],
            },
            {
                id: "devnet-contract",
                title: "Treat the Devnet as a preview",
                duration: "7 min",
                track: "deep",
                kind: "explain",
                objective: "Separate a learning environment from production guarantees.",
                concept: (
                    <>
                        <p>
                            The Products Devnet is a <strong>public developer preview</strong>. Tokens have no
                            real value, services may be reset and flows can change between builds. That freedom
                            makes it ideal for learning, but unsuitable for promises of permanence or value.
                        </p>
                        <p>
                            Always select the network explicitly. The deployment tools use{" "}
                            <code>--env devnet</code>; CDM uses <code>-n devnet</code>. Omitting the flag can
                            silently send your work to another environment.
                        </p>
                    </>
                ),
                deepDive: (
                    <>
                        <h3>Prototype the invariant, not the illusion</h3>
                        <p>
                            A useful Devnet test proves that your Product behaves correctly across account
                            changes, reloads, failed signatures and network delays. It does not prove economic
                            security, uptime or mainnet readiness.
                        </p>
                    </>
                ),
                code: {
                    language: "bash",
                    filename: "network-checklist.sh",
                    snippet: `# Publishing and naming
pad --help            # commands use: --env devnet
dotns --help          # commands use: --env devnet

# Contracts
cdm setup --check
cdm build -n devnet`,
                },
                resources: [
                    {
                        title: "Developer quickstart",
                        url: `${DOCS}/getting-started/developers/`,
                        type: "docs",
                        description: "The official first-Product loop and required network flags.",
                    },
                ],
            },
        ],
    },
    {
        id: "boot",
        number: "01",
        title: "Boot your Product",
        icon: "↗",
        kicker: "Build",
        outcome: "Run a typed static Product inside the host boundary.",
        accent: "#ff8a00",
        principle: (
            <>
                Trust begins with a truthful interface. When a person may be seeking care, never hide whether
                the host, account or network is unavailable; show the real state and a clear recovery path.
            </>
        ),
        lessons: [
            {
                id: "start-in-host",
                title: "Start inside the host",
                duration: "18 min",
                track: "both",
                kind: "build",
                objective: "Create the SDK app once and surface a useful host-unavailable state.",
                concept: (
                    <>
                        <p>
                            Start with the smallest possible React and TypeScript static app. If you already
                            opened a Hackademy starter, use that repository. If you are starting from an empty
                            terminal, create a Vite React project first, then add the Product SDK.
                        </p>
                        <p>
                            A Product expects a host container. Outside the Polkadot app, desktop client or{" "}
                            <code>dev-dot.li</code>, SDK initialisation can fail before any network call. Treat
                            that as a first-class screen, not a console surprise.
                        </p>
                    </>
                ),
                code: {
                    language: "typescript",
                    filename: "src/product.ts",
                    snippet: `import { createApp } from "@parity/product-sdk";

export const humanityCareProduct = createApp({
  name: "humanity-care",
  cloudStorage: { environment: "devnet" },
});

// In your UI, catch initialization errors and explain
// that the Product must run inside a supported host.`,
                },
                lab: {
                    title: "Create a truthful boot screen",
                    purpose: (
                        <>
                            Make the Product’s operating boundary visible before adding features. A person
                            should always know whether the app is connecting, usable or waiting for the Polkadot host.
                        </>
                    ),
                    file: "New React/Vite project + src/product.ts + src/App.tsx",
                    prerequisites: [
                        <>Use a laptop terminal and an editor. After the project exists, every command runs from the folder that contains <code>package.json</code>.</>,
                        <>If you already opened the provided Hackademy starter, treat it as the project root and skip the project-creation step.</>,
                    ],
                    steps: [
                        {
                            where: "Terminal · parent folder or existing starter",
                            action: (
                                <>
                                    If you do not already have a React project, run{" "}
                                    <code>npm create vite@latest humanity-care -- --template react-ts</code>, then{" "}
                                    <code>cd humanity-care</code> and <code>npm install</code>. If you are using the
                                    starter, open its root folder instead.
                                </>
                            ),
                            expected: <>The project root contains <code>package.json</code>, <code>src/</code>, <code>react</code>, <code>typescript</code> and <code>vite</code>.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: <>Run <code>node --version</code>. If it reports lower than <code>v22</code>, switch Node versions before continuing.</>,
                            expected: <><code>v22.x</code> or newer.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: <>Run <code>npm install @parity/product-sdk</code>, then <code>npm ls @parity/product-sdk react vite</code>.</>,
                            expected: <>The dependency tree shows one Product SDK version and the React/Vite app dependencies without <code>UNMET DEPENDENCY</code>.</>,
                        },
                        {
                            where: "Editor · src/product.ts",
                            action: <>Create the file if it does not exist, import <code>createApp</code>, and export the Product initialisation promise at module scope using the example above. Do not call <code>createApp()</code> inside a component body or effect.</>,
                            expected: <>React StrictMode cannot create two Product instances.</>,
                        },
                        {
                            where: "Editor · src/App.tsx",
                            action: <>Render separate connecting, ready and host-unavailable views. The failure view must say where to reopen the Product and include a Retry action.</>,
                            expected: <>No blank screen and no raw stack trace for any boot state.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: <>Run <code>npm run dev</code>, open the printed local URL, then open the same Product inside a supported Polkadot host.</>,
                            expected: <>Local/outside-host mode shows the recovery view; the host reaches Ready.</>,
                        },
                    ],
                    checkpoint: "Inside the host you reach Ready; outside it you see a useful recovery message.",
                },
                aiTips: [
                    {
                        type: "build",
                        title: "Design the boot state before features",
                        rationale: "Host failures are part of the product experience, not an edge case.",
                        prompt: `Review my React boot flow for a Polkadot Product. It initializes @parity/product-sdk once and must show connecting, ready, and host-unavailable states. Find race conditions, duplicate initialization in React StrictMode, and inaccessible loading patterns. Suggest the smallest robust component.`,
                    },
                ],
                resources: [
                    {
                        title: "Use platform services from the SDK",
                        url: `${DOCS}/guides/platform-services-sdk/`,
                        type: "docs",
                        description: "Current umbrella imports, host boundary and Result model.",
                    },
                    {
                        title: "Product SDK source",
                        url: SDK_REPO,
                        type: "repo",
                        description: "Packages, releases and experimental-status notice.",
                    },
                ],
            },
            {
                id: "choose-surface",
                title: "Choose the smallest SDK surface",
                duration: "10 min",
                track: "deep",
                kind: "explain",
                objective: "Select Product SDK modules from user needs instead of importing everything.",
                concept: (
                    <>
                        <p>
                            Product architecture begins with capabilities, not packages. Map each user action
                            to one service: read chain state, request a signature, persist bytes, call shared
                            logic or read identity.
                        </p>
                        <ul className="concept-list">
                            <li><code>/wallet</code>: accounts and host-routed signatures</li>
                            <li><code>/chain</code>: typed queries against the Devnet chains</li>
                            <li><code>/cloud-storage</code>: content-addressed storage</li>
                            <li><code>/contracts</code>: PolkaVM contract reads and writes</li>
                            <li><code>/identity</code>: names, aliases and personhood-aware flows</li>
                        </ul>
                    </>
                ),
                deepDive: (
                    <>
                        <h3>Bundle size is product quality</h3>
                        <p>
                            Chain descriptors are large generated modules. Prefer preset APIs while learning,
                            then move to explicit descriptors when you need only one chain or a tighter bundle.
                        </p>
                    </>
                ),
                aiTips: [
                    {
                        type: "explore",
                        title: "Turn features into a dependency map",
                        rationale: "The map prevents speculative infrastructure.",
                        prompt: `Here are the user actions in my Product: [paste actions]. Map each action to the minimum @parity/product-sdk subpath and Devnet chain it needs. Flag anything that can remain local. Return a compact capability table and explain the heaviest dependency.`,
                    },
                ],
                resources: [
                    {
                        title: "Product SDK package map",
                        url: SDK_REPO,
                        type: "repo",
                        description: "Authoritative list of current SDK modules.",
                    },
                ],
            },
        ],
    },
    {
        id: "human",
        number: "02",
        title: "Connect a human",
        icon: "◉",
        kicker: "Trust",
        outcome: "Request an account and signature without handling private keys.",
        accent: "#7c3aed",
        principle: (
            <>
                Identity belongs with the person, not the Product. Ask for consent at the moment of value,
                request the minimum authority and keep the Human Key portable so participation never becomes
                dependence on one application.
            </>
        ),
        lessons: [
            {
                id: "connect-account",
                title: "Connect an account safely",
                duration: "18 min",
                track: "both",
                kind: "build",
                objective: "Handle account connection as a Result and keep selection explicit.",
                concept: (
                    <>
                        <p>
                            The host owns the private-key boundary. Your Product requests accounts and receives
                            a signer interface; it never reads or stores a seed phrase.
                        </p>
                        <p>
                            Connection is permissioned and can fail. SDK operations commonly return a
                            discriminated <code>Result</code>, so check <code>ok</code> before using{" "}
                            <code>value</code>.
                        </p>
                    </>
                ),
                diagram: <SignerFlow />,
                code: {
                    language: "typescript",
                    filename: "src/wallet.ts",
                    snippet: `import { SignerManager } from "@parity/product-sdk/wallet";

export const wallet = new SignerManager();

export async function connectFirstAccount() {
  const connected = await wallet.connect();
  if (!connected.ok) return connected;

  const [account] = connected.value;
  if (!account) throw new Error("The host returned no accounts");

  wallet.selectAccount(account.address);
  return { ok: true as const, account };
}`,
                },
                lab: {
                    title: "Make account state understandable",
                    purpose: (
                        <>
                            Preserve informed consent at the private-key boundary. The Product may request a
                            signer, but the person must understand the request and remain free to reject or switch.
                        </>
                    ),
                    file: "src/App.tsx",
                    prerequisites: [
                        <>Complete the boot lab so host-unavailable errors already have a visible recovery state.</>,
                        <>Run <code>npm run dev</code> from the repository root and keep the Product open in the host.</>,
                    ],
                    steps: [
                        {
                            where: "Editor · src/App.tsx",
                            action: <>Add a short explanation beside the Connect action: the account owns the Human Key and signs Care Circle actions, while the Product never receives the private key.</>,
                            expected: <>The purpose is visible before the host permission prompt opens.</>,
                        },
                        {
                            where: "Editor · connection handler",
                            action: <>Call <code>wallet.connect()</code>, branch on <code>connected.ok</code>, and only select an address that exists in <code>connected.value</code>.</>,
                            expected: <>Rejected permission and an empty account list cannot fall through to the ready state.</>,
                        },
                        {
                            where: "Editor · ready view",
                            action: <>Render the shortened SS58 address, account source and a labelled selector when more than one account is returned.</>,
                            expected: <>The active signing identity is always visible before a write.</>,
                        },
                        {
                            where: "Polkadot host · manual test",
                            action: <>Test four paths in order: Allow, Reject, Retry, then switch to another account. Do not reload between Reject and Retry.</>,
                            expected: <>Each path has distinct copy and switching updates the displayed address immediately.</>,
                        },
                    ],
                    checkpoint: "A user can connect, reject, retry and switch accounts without reloading.",
                },
                resources: [
                    {
                        title: "SDK signing guide",
                        url: `${DOCS}/guides/platform-services-sdk/#sign-transactions`,
                        type: "docs",
                        description: "Current SignerManager flow and Result handling.",
                    },
                ],
            },
            {
                id: "signature-boundary",
                title: "Understand the signing boundary",
                duration: "12 min",
                track: "deep",
                kind: "explain",
                objective: "Describe what a signature proves and what it cannot prove.",
                concept: (
                    <>
                        <p>
                            A signature proves that the selected account approved a specific payload. It does not
                            prove that the person understood the action, is unique, or is authorised by your
                            business rules.
                        </p>
                        <p>
                            Keep the prompt human-readable, bind it to your Product and reject stale or replayed
                            challenges when signatures are used for authentication.
                        </p>
                    </>
                ),
                deepDive: (
                    <>
                        <h3>Account, identity and personhood are different claims</h3>
                        <p>
                            An account controls a key. A username links a recognisable name to an account.
                            Personhood provides a stronger “distinct person” signal. Your Product should request
                            only the claim needed for the current action.
                        </p>
                    </>
                ),
                aiTips: [
                    {
                        type: "understand",
                        title: "Threat-model a signing flow",
                        rationale: "Good signing UX begins with the exact claim being authorised.",
                        prompt: `Threat-model this Product signature request: [paste request]. What exactly does the signature prove? Identify replay, phishing, wrong-network, wrong-account and ambiguous-payload risks. Rewrite the payload and confirmation copy so a non-expert can understand the action.`,
                    },
                ],
                resources: [
                    {
                        title: "Identity and personhood",
                        url: `${DOCS}/architecture/identity/`,
                        type: "docs",
                        description: "Accounts, names, aliases and personhood tiers.",
                    },
                ],
            },
        ],
    },
    {
        id: "read",
        number: "03",
        title: "Read the network",
        icon: "⌁",
        kicker: "Observe",
        outcome: "Query the correct Devnet chain and close connections cleanly.",
        accent: "#0070f3",
        principle: (
            <>
                Solidarity needs trust without blind dependence. Show which network produced a result and
                turn every important claim into evidence that a member, clinician or supporter can verify
                independently.
            </>
        ),
        lessons: [
            {
                id: "typed-chain-query",
                title: "Make one typed chain query",
                duration: "16 min",
                track: "both",
                kind: "build",
                objective: "Read live Asset Hub state with the explicit devnet preset.",
                concept: (
                    <>
                        <p>
                            Use the preset chain API for your first query. It loads typed access to Asset Hub,
                            Bulletin and People, routed through the host.
                        </p>
                        <p>
                            Read state before you write it. A block number or account record is enough to prove
                            the Product is connected to the intended network.
                        </p>
                    </>
                ),
                code: {
                    language: "typescript",
                    filename: "src/network.ts",
                    snippet: `import { getChainAPI } from "@parity/product-sdk/chain";

export async function readDevnetStatus(address: string) {
  const client = await getChainAPI("devnet");
  try {
    const [block, account] = await Promise.all([
      client.assetHub.query.System.Number.getValue(),
      client.assetHub.query.System.Account.getValue(address),
    ]);
    return { block, free: account.data.free };
  } finally {
    client.destroy();
  }
}`,
                },
                lab: {
                    title: "Add a network evidence panel",
                    purpose: (
                        <>
                            Replace “the app seems connected” with observable evidence from the intended chain.
                            This is the first habit of a truth-based Product: name the source and show freshness.
                        </>
                    ),
                    file: "src/components/NetworkStatus.tsx",
                    prerequisites: [
                        <>The account lab is complete and <code>src/App.tsx</code> can pass the selected SS58 address to a child component.</>,
                        <>The development server is running from the repository root with <code>npm run dev</code>.</>,
                    ],
                    steps: [
                        {
                            where: "Editor · src/network.ts",
                            action: <>Add <code>readDevnetStatus(address)</code> from the example and keep <code>getChainAPI("devnet")</code> explicit.</>,
                            expected: <>The function returns an Asset Hub block and account balance, then destroys its client in <code>finally</code>.</>,
                        },
                        {
                            where: "Editor · src/components/NetworkStatus.tsx",
                            action: <>Create loading, ready and error states. In ready, render “Products Devnet · Asset Hub”, the block number and <code>new Date().toLocaleTimeString()</code>.</>,
                            expected: <>The panel says what was read, where it came from and when.</>,
                        },
                        {
                            where: "Editor · src/App.tsx",
                            action: <>Render <code>&lt;NetworkStatus address=&#123;account.address&#125; /&gt;</code> only after an account is selected.</>,
                            expected: <>Changing accounts starts a fresh read for the new address.</>,
                        },
                        {
                            where: "Polkadot host · manual test",
                            action: <>Press Retry and confirm the timestamp or block changes. Then disable the network once and confirm the error state keeps Retry available.</>,
                            expected: <>A failed query never leaves stale data looking current.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: <>Run <code>npm run build</code> after the manual test.</>,
                            expected: <>TypeScript and the production bundle finish successfully.</>,
                        },
                    ],
                    checkpoint: "The panel shows fresh Devnet data and recovers from a failed query.",
                },
                resources: [
                    {
                        title: "Connect to the chains",
                        url: `${DOCS}/guides/platform-services-sdk/#connect-to-the-chains`,
                        type: "docs",
                        description: "Preset and explicit-descriptor connection paths.",
                    },
                    {
                        title: "Polkadot Hub overview",
                        url: "https://docs.polkadot.com/reference/polkadot-hub/",
                        type: "docs",
                        description: "The wider Hub model and capabilities.",
                    },
                ],
            },
            {
                id: "three-chain-design",
                title: "Put state on the right chain",
                duration: "12 min",
                track: "deep",
                kind: "explain",
                objective: "Place data by responsibility rather than by convenience.",
                concept: (
                    <>
                        <ul className="concept-list">
                            <li><strong>Asset Hub:</strong> scarce, shared, executable state.</li>
                            <li><strong>People:</strong> identity and personhood signals.</li>
                            <li><strong>Bulletin:</strong> application bundles and larger content-addressed bytes.</li>
                            <li><strong>Browser/host storage:</strong> disposable UI state and CID pointers.</li>
                        </ul>
                        <p>
                            A high-quality Product combines these layers. Putting every byte in a contract is
                            expensive; keeping every decision in the browser is not shared or verifiable.
                        </p>
                    </>
                ),
                deepDive: (
                    <>
                        <h3>Design by lifecycle</h3>
                        <p>
                            Ask who must read the data, who may change it, how long it matters and whether code
                            must enforce a rule. Those answers usually reveal the correct chain and storage form.
                        </p>
                    </>
                ),
                aiTips: [
                    {
                        type: "explore",
                        title: "Run a state-placement review",
                        rationale: "Most decentralised apps fail at data placement, not syntax.",
                        prompt: `Review this Product data model: [paste fields]. For each field, choose browser/host local storage, Bulletin, Asset Hub contract state, or People identity. Explain the choice using readers, writers, lifetime, privacy, cost and verification needs. Flag data that should never be public.`,
                    },
                ],
                resources: [
                    {
                        title: "Network architecture",
                        url: `${DOCS}/architecture/network/`,
                        type: "docs",
                        description: "Responsibilities and deployment topology of the Devnet chains.",
                    },
                ],
            },
        ],
    },
    {
        id: "memory",
        number: "04",
        title: "Give it memory",
        icon: "◇",
        kicker: "Persist",
        outcome: "Store and recover a Human Key manifest from Bulletin by CID.",
        accent: "#00a878",
        principle: (
            <>
                Portability must not become surveillance. A Human Key should carry useful context between
                communities while exposing as little as possible; privacy, consent and retention are
                architecture decisions.
            </>
        ),
        lessons: [
            {
                id: "store-build-log",
                title: "Persist the Human Key",
                duration: "24 min",
                track: "both",
                kind: "build",
                objective: "Upload a public Human Key manifest, retain the CID and fetch the exact content after reload.",
                concept: (
                    <>
                        <p>
                            Cloud Storage writes bytes to Bulletin and returns a{" "}
                            <strong>content identifier (CID)</strong>. The CID is derived from the content:
                            identical bytes produce the same address, and any change produces a different one.
                        </p>
                        <p>
                            Uploads require the selected account and a live Bulletin storage authorisation.
                            Reads also pass through the host. Surface both requirements before the user presses
                            Save.
                        </p>
                    </>
                ),
                diagram: <ContentAddressed />,
                code: {
                    language: "typescript",
                    filename: "src/human-key.ts",
                    snippet: `const cloud = app.cloudStorage;
if (!cloud) throw new Error("Cloud Storage is disabled");

const manifest = {
  schema: "human-key/v1",
  publicAlias: "knzeng.01",
  purpose: "Coordinate care support with consent",
  consentScope: "public-profile-only",
  createdAt: new Date().toISOString(),
};

const bytes = new TextEncoder().encode(JSON.stringify(manifest));
const uploaded = await cloud.upload(bytes);
if (!uploaded.ok) throw uploaded.error;

const fetched = await cloud.fetch(uploaded.value);
if (!fetched.ok) throw fetched.error;

const restored = JSON.parse(new TextDecoder().decode(fetched.value));`,
                },
                lab: {
                    title: "Prove the Human Key survives a reload",
                    purpose: (
                        <>
                            Move the Human Key’s public manifest out of the browser while keeping the data
                            model small and consent-scoped. The reload is the proof that the record outlives React state.
                        </>
                    ),
                    file: "src/features/human-key.ts",
                    prerequisites: [
                        <>
                            Copy the selected SS58 address shown by the Product. In the{" "}
                            <a href="https://paritytech.github.io/polkadot-bulletin-chain/" target="_blank" rel="noreferrer">
                                Bulletin Chain Console
                            </a>, select <strong>Products Devnet → Faucet</strong> and authorise that address.
                        </>,
                        <>Confirm the manifest contains no medical data, diagnosis, prescription, seed phrase or private message; Bulletin content is public.</>,
                    ],
                    steps: [
                        {
                            where: "Editor · src/features/human-key.ts",
                            action: <>Create a typed manifest with <code>schema</code>, <code>publicAlias</code>, <code>owner</code>, <code>consentScope</code> and <code>createdAt: new Date().toISOString()</code>.</>,
                            expected: <>A JSON-serialisable public record with no browser-only values and no medical details.</>,
                        },
                        {
                            where: "Editor · Product initialisation",
                            action: <>Verify Cloud Storage is configured with <code>environment: "devnet"</code>. Do not rely on its default network.</>,
                            expected: <>Uploads target Products Devnet Bulletin, not Paseo or another preset.</>,
                        },
                        {
                            where: "Editor · saveHumanKey()",
                            action: <>Encode <code>JSON.stringify(manifest)</code> with <code>TextEncoder</code>, call <code>cloud.upload(bytes)</code>, check <code>uploaded.ok</code>, and retain only <code>uploaded.value</code> as the latest CID pointer.</>,
                            expected: <>The UI shows the returned CID only after the SDK reports success.</>,
                        },
                        {
                            where: "Editor · loadHumanKey()",
                            action: <>Read the CID pointer, call <code>cloud.fetch(cid)</code>, check the Result, decode the bytes and parse the JSON.</>,
                            expected: <>Missing CID, failed fetch and malformed JSON produce different recovery messages.</>,
                        },
                        {
                            where: "Polkadot host · manual test",
                            action: <>Save “Human Key v1”, copy its CID, perform a full page reload, and confirm the same alias, consent scope and owner return.</>,
                            expected: <>The recovered UI and copied CID match the manifest created before reload.</>,
                        },
                    ],
                    checkpoint: "After a full reload, the same Human Key manifest is reconstructed from its CID.",
                },
                aiTips: [
                    {
                        type: "debug",
                        title: "Diagnose storage failures in the right order",
                        rationale: "Network, permission, encoding and account errors look similar from the UI.",
                        prompt: `Build a diagnostic checklist for a failed @parity/product-sdk Cloud Storage upload on the Products Devnet. Check host context, selected account, explicit devnet environment, Bulletin storage authorisation, byte encoding, Result handling and expired allowances in the most useful order.`,
                    },
                ],
                resources: [
                    {
                        title: "Store and retrieve data",
                        url: `${DOCS}/guides/platform-services-sdk/#store-and-retrieve-data-cloud-storage`,
                        type: "docs",
                        description: "Current umbrella Cloud Storage API and Devnet environment warning.",
                    },
                    {
                        title: "Build and publish applications",
                        url: `${DOCS}/guides/build-and-publish/`,
                        type: "docs",
                        description: "Bulletin authorisation and bundle publishing flow.",
                    },
                ],
            },
            {
                id: "content-model",
                title: "Design immutable data that can evolve",
                duration: "14 min",
                track: "deep",
                kind: "explain",
                objective: "Model versions and pointers without pretending immutable bytes can be edited.",
                concept: (
                    <>
                        <p>
                            Updating content means uploading new bytes and receiving a new CID. Model this
                            explicitly with a version, optional previous CID and a small mutable pointer to the
                            latest version.
                        </p>
                        <div className="lesson-callout lesson-callout--warning">
                            <strong>Public means public.</strong> Do not upload secrets, access tokens, seed
                            phrases, medical details or personal data you expect to erase later.
                        </div>
                    </>
                ),
                deepDive: (
                    <>
                        <h3>Integrity is not availability forever</h3>
                        <p>
                            A CID lets a reader verify that fetched bytes are the intended bytes. Persistence
                            still depends on the Devnet and its retention rules. Describe the guarantee your
                            Product actually has.
                        </p>
                    </>
                ),
                code: {
                    language: "typescript",
                    filename: "src/types/human-key.ts",
                    snippet: `type HumanKeyDocument = {
  schema: "human-key/v1";
  previous?: string;
  owner: string;
  publicAlias: string;
  consentScope: "public-profile-only";
  evidence: Array<{
    id: string;
    label: string;
    cid: string;
    createdAt: string;
  }>;
};`,
                },
                aiTips: [
                    {
                        type: "understand",
                        title: "Review the permanence claim",
                        rationale: "Precise language protects users from false expectations.",
                        prompt: `Review this copy about my CID-based storage: "[paste copy]". Separate content integrity, addressability, network retention, availability and deletion. Rewrite it so a non-technical user understands exactly what is and is not guaranteed on a public Devnet.`,
                    },
                ],
            },
        ],
    },
    {
        id: "publish",
        number: "05",
        title: "Put it on the map",
        icon: "⌂",
        kicker: "Publish",
        outcome: "Publish the static bundle and resolve it from a .dot name.",
        accent: "#e6007a",
        principle: (
            <>
                Access to a care commons should not disappear when one company changes its terms. Keep
                delivery inspectable, ownership explicit and source moddable so communities can continue
                without the original builder.
            </>
        ),
        lessons: [
            {
                id: "publish-dot",
                title: "Claim a name and publish",
                duration: "28 min",
                track: "both",
                kind: "launch",
                objective: "Verify the owner, bundle CID and live gateway URL independently.",
                concept: (
                    <>
                        <p>
                            Publishing has two durable outputs: a bundle on Bulletin and a{" "}
                            <code>.dot</code> name whose resolver points to that bundle CID. The{" "}
                            <code>pad</code> CLI coordinates the upload and binding.
                        </p>
                        <p>Prepare three independent prerequisites before publishing:</p>
                        <ul className="concept-list">
                            <li><strong>Asset Hub tokens:</strong> pay transaction fees.</li>
                            <li><strong>EVM account mapping:</strong> allows PolkaVM contract calls.</li>
                            <li><strong>Bulletin authorisation:</strong> grants a finite storage allowance.</li>
                        </ul>
                    </>
                ),
                code: {
                    language: "bash",
                    filename: "publish.sh",
                    snippet: `node --version              # Node 22+
npm run build               # emits ./dist

dotns account address
dotns account map --env devnet
dotns lookup name humanity-care --env devnet
dotns register domain -n humanity-care --env devnet

pad ./dist humanity-care.dot --env devnet --mnemonic "$MNEMONIC"

# Verify independently
dotns lookup owner-of humanity-care --env devnet
dotns content view humanity-care --env devnet`,
                },
                lab: {
                    title: "Complete the three-proof deploy",
                    purpose: (
                        <>
                            Prove three separate facts: you own the name, the name resolves to the bundle CID,
                            and a fresh browser can load those bytes. A successful CLI exit alone proves none of them.
                        </>
                    ),
                    file: "Terminal + Devnet consoles",
                    prerequisites: [
                        <>Open a terminal in the repository root, the folder containing <code>package.json</code>. The <code>dist/</code> folder is created later by <code>npm run build</code>.</>,
                        <>If <code>pad --version</code> or <code>dotns --version</code> fails, install the CLIs with <code>npm i -g @polkadot-community-foundation/dotns-cli @polkadot-community-foundation/polkadot-app-deploy</code>.</>,
                        <>Choose a unique label such as <code>humanity-care42</code>. In commands below, replace <code>&lt;name&gt;</code> with the label only, without <code>.dot</code>.</>,
                        <>Keep the mnemonic in the current shell as <code>$MNEMONIC</code>; never paste it into source, screenshots or command output.</>,
                    ],
                    steps: [
                        {
                            where: "Terminal · repository root",
                            action: (
                                <>
                                    Run <code>node --version</code>, <code>pad --version</code> and <code>dotns --version</code>.
                                    Then run <code>export DOTNS_MNEMONIC="$MNEMONIC"</code> and <code>dotns account address</code>.
                                </>
                            ),
                            expected: <>Node 22+, both CLIs available, and one SS58 deploy address you can copy.</>,
                        },
                        {
                            where: "Browser · Devnet prerequisites",
                            action: (
                                <>
                                    Fund that SS58 address on Paseo Asset Hub using the Polkadot faucet. Then open
                                    the Bulletin Chain Console, select <strong>Products Devnet → Faucet</strong>,
                                    and grant storage authorisation to the same address.
                                </>
                            ),
                            expected: <>The deploy signer has Asset Hub tokens and a live Bulletin byte/transaction quota.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: (
                                <>
                                    Run <code>dotns account map --env devnet</code>, then{" "}
                                    <code>dotns lookup name &lt;name&gt; --env devnet</code>. If available, register it with{" "}
                                    <code>dotns register domain -n &lt;name&gt; --env devnet</code>.
                                </>
                            ),
                            expected: <><code>dotns lookup owner-of &lt;name&gt; --env devnet</code> returns your signer, not a shared or previous owner.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: (
                                <>
                                    Run <code>npm run build</code>. After <code>dist/</code> is created, publish with{" "}
                                    <code>pad ./dist &lt;name&gt;.dot --env devnet --mnemonic "$MNEMONIC"</code>.
                                </>
                            ),
                            expected: <>The final output includes <code>Verified on-chain:</code> and a CID.</>,
                        },
                        {
                            where: "Terminal + fresh browser tab",
                            action: (
                                <>
                                    Run <code>dotns lookup owner-of &lt;name&gt; --env devnet</code> and{" "}
                                    <code>dotns content view &lt;name&gt; --env devnet</code>. Open{" "}
                                    <code>https://&lt;name&gt;.dev-dot.li</code> in a fresh tab.
                                </>
                            ),
                            expected: <>The owner is yours, the resolver CID matches <code>pad</code>, and the page loads at the matching label.</>,
                        },
                    ],
                    checkpoint: "The owner, CID and live page all agree. The Product is not merely “CLI successful”.",
                },
                aiTips: [
                    {
                        type: "debug",
                        title: "Read deploy failures by layer",
                        rationale: "A naming failure, a storage failure and an Asset Hub failure need different fixes.",
                        prompt: `I am publishing a Product with pad and dotns on the Products Devnet. Here is the full error: [paste error]. Classify it as tooling, signer, token funding, EVM mapping, Bulletin authorisation, domain ownership, bundle build or resolver verification. Give me the safest read-only check first, then the minimum fix.`,
                    },
                ],
                resources: [
                    {
                        title: "Build and publish",
                        url: `${DOCS}/guides/build-and-publish/`,
                        type: "docs",
                        description: "Official prerequisites, pad flow and verification.",
                    },
                    {
                        title: "Register a .dot domain",
                        url: `${DOCS}/guides/register-a-dot-name/`,
                        type: "docs",
                        description: "Account ownership, commit-reveal and resolver management.",
                    },
                ],
            },
            {
                id: "deployment-pipeline",
                title: "Understand what the URL proves",
                duration: "12 min",
                track: "deep",
                kind: "explain",
                objective: "Trace a request from .dot resolution to verified bundle bytes.",
                concept: (
                    <>
                        <p>
                            A <code>.dot</code> name is not a traditional DNS record. The name is owned on Asset
                            Hub, its resolver carries a content hash, and the gateway uses that pointer to load
                            the static bundle from Bulletin.
                        </p>
                        <ol className="concept-steps">
                            <li>The user opens <code>humanity-care.dev-dot.li</code>.</li>
                            <li>The gateway resolves <code>humanity-care.dot</code>.</li>
                            <li>The resolver returns the bundle CID.</li>
                            <li>The gateway fetches bytes whose content matches that CID.</li>
                        </ol>
                    </>
                ),
                deepDive: (
                    <>
                        <h3>Ownership and hosting are separate</h3>
                        <p>
                            Owning the name controls where it points. Publishing the bytes makes a bundle
                            retrievable. A trustworthy release process verifies both facts after every deploy.
                        </p>
                    </>
                ),
                resources: [
                    {
                        title: "App delivery architecture",
                        url: `${DOCS}/architecture/app-delivery/`,
                        type: "docs",
                        description: "How the gateway, DotNS and Bulletin fit together.",
                    },
                ],
            },
        ],
    },
    {
        id: "program",
        number: "06",
        title: "Make it programmable",
        icon: "⟐",
        kicker: "Program",
        outcome: "Deploy shared rules with PolkaVM and resolve them through CDM.",
        accent: "#6d5dfc",
        principle: (
            <>
                Encode only the shared rule needed to make support trustworthy. The network may prove that a
                clinician attested a request hash; it should never become a repository for someone’s medical
                life. Keep rules small, public and predictable.
            </>
        ),
        lessons: [
            {
                id: "deploy-contract",
                title: "Deploy Care Circle rules",
                duration: "32 min",
                track: "both",
                kind: "build",
                objective: "Publish a Care Circle attestation package and verify its ABI and registry entry.",
                concept: (
                    <>
                        <p>
                            Move only the rule that must be shared into a contract. For Humanity Care Commons, the
                            first Care Circle rule is compact: a verifier account can attest a request hash once,
                            and the contract stores no diagnosis, treatment note or private medical content.
                        </p>
                        <p>
                            Contracts run as PolkaVM bytecode through <code>pallet-revive</code> on Asset Hub.
                            CDM gives them package semantics: build, publish metadata, deploy and register a
                            stable package name.
                        </p>
                    </>
                ),
                code: {
                    language: "bash",
                    filename: "contract-workflow.sh",
                    snippet: `cdm setup
cdm setup --check

cdm init -n devnet
# or: cdm account set -n devnet --mnemonic "<12 or 24 words>"
cdm account bal -n devnet
cdm account map -n devnet

# Rename every @example/* package before the first build.

cdm build -n devnet
# Verify both .polkavm and .abi.json artifacts exist.

cdm deploy -n devnet
# Verify the package by resolving it from an empty folder:
# cdm install @yourname/care-circle-attestations -n devnet`,
                },
                lab: {
                    title: "Publish a contract package you can consume",
                    purpose: (
                        <>
                            Turn one shared invariant into a small, discoverable contract package. CDM deploys
                            the code and registers its address; <code>cdm install</code> only resolves a package
                            that has already been published.
                        </>
                    ),
                    file: "Contract source + cdm.json",
                    prerequisites: [
                        <>Run this lab on a laptop with Node 22+. If <code>cdm --version</code> fails, install it with <code>npm i -g @polkadot-community-foundation/cdm-cli</code>.</>,
                        <>Use your own CDM account, not the shared dev account. Generate one with <code>cdm init -n devnet</code> or import one with <code>cdm account set -n devnet --mnemonic "&lt;12 or 24 words&gt;"</code>.</>,
                        <>Choose a globally unique package such as <code>@yourname/care-circle-attestations</code>. Do not reuse tutorial placeholders.</>,
                    ],
                    steps: [
                        {
                            where: "PRODUCT-NOTES.md · invariant",
                            action: <>Write exactly one rule: “a verifier account can attest a given Care Request hash at most once.” List the minimum storage and read methods needed to verify it.</>,
                            expected: <>Private medical context stays off-chain and off public storage; the contract stores only the request hash, verifier and compact status data.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: <>Run <code>cdm setup</code> once if needed, then <code>cdm setup --check</code>.</>,
                            expected: <>The check confirms the Rust/PolkaVM toolchain before you investigate contract code.</>,
                        },
                        {
                            where: "Terminal · Asset Hub balance",
                            action: <>Run <code>cdm account bal -n devnet</code>. If the account is unfunded, copy its SS58 address into the Devnet Asset Hub faucet and wait for the balance to update.</>,
                            expected: <>The account that will own the package has a non-zero Asset Hub balance.</>,
                        },
                        {
                            where: "Terminal · EVM mapping",
                            action: <>Inspect the same account in the balance output. If it is not mapped, run <code>cdm account map -n devnet</code>, approve the transaction and run the balance check again.</>,
                            expected: <>The account is reported as mapped before any PolkaVM deployment begins.</>,
                        },
                        {
                            where: "Browser · Bulletin Chain Console",
                            action: <>Open the Bulletin Chain Console, select Products Devnet and authorise that same SS58 address when its allowance is missing or expired.</>,
                            expected: <>The address has a live Bulletin transaction and byte allowance.</>,
                        },
                        {
                            where: "Editor · contract manifest and source",
                            action: <>Replace every <code>@example/*</code> name with your unique package, set the source and constructor in <code>cdm.json</code>, then implement the invariant.</>,
                            expected: <>The package name, source path and constructor all refer to files that exist in this repository.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: <>Run <code>cdm build -n devnet</code> and inspect the printed artifact paths.</>,
                            expected: <>Both a non-empty <code>.polkavm</code> bytecode file and <code>.abi.json</code> file exist.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: <>Run <code>cdm account bal -n devnet</code> one more time, then <code>cdm deploy -n devnet</code>. Record the package name, version, address and metadata CID from the deploy output and resolver check.</>,
                            expected: <>The registry row has a version, metadata and address, with no dots or missing fields.</>,
                        },
                        {
                            where: "Terminal · independent resolution check",
                            action: <>From an empty temporary folder, run <code>cdm install @yourname/care-circle-attestations -n devnet</code>.</>,
                            expected: <>Install resolves the package you just deployed. A “not found in registry” result means deployment/registration is incomplete or the name differs.</>,
                        },
                    ],
                    checkpoint: "CDM resolves your package to an address and usable ABI on the Devnet.",
                },
                aiTips: [
                    {
                        type: "build",
                        title: "Shrink the contract before writing it",
                        rationale: "The safest contract is the smallest enforceable shared rule.",
                        prompt: `Design the smallest PolkaVM contract for this invariant: "a verifier account can attest a Care Request hash at most once". Define storage, methods, events, errors and read APIs. Keep diagnosis, prescriptions and medical act details out of contract state and public storage. Explain replay, unbounded-growth, verifier-governance and false-attestation risks before producing code.`,
                    },
                ],
                resources: [
                    {
                        title: "Deploy and register contracts",
                        url: `${DOCS}/guides/deploy-contracts-cdm/`,
                        type: "docs",
                        description: "Current Devnet CDM setup, build and deployment workflow.",
                    },
                    {
                        title: "Smart contracts and CDM",
                        url: `${DOCS}/architecture/contracts/`,
                        type: "docs",
                        description: "Registry ownership, metadata and package resolution.",
                    },
                    {
                        title: "Smart contracts on Polkadot Hub",
                        url: "https://docs.polkadot.com/polkadot-protocol/smart-contract-basics/overview/",
                        type: "docs",
                        description: "PolkaVM, EVM compatibility and the wider Hub context.",
                    },
                ],
            },
            {
                id: "contract-from-product",
                title: "Call the contract from the Product",
                duration: "20 min",
                track: "deep",
                kind: "build",
                objective: "Separate read-only queries, signed writes and registry resolution failures.",
                concept: (
                    <>
                        <p>
                            A contract method exposes two paths: <code>query()</code> simulates a read without a
                            transaction; <code>tx()</code> prepares and submits a signed state change.
                        </p>
                        <p>
                            Resolve the address and ABI from the Devnet package registry rather than copying an
                            address from a previous environment. Always inspect <code>success</code> on queries
                            and surface contract reverts as user-facing outcomes.
                        </p>
                    </>
                ),
                code: {
                    language: "typescript",
                    filename: "src/contracts/careCircle.ts",
                    snippet: `import {
  createContract,
  createContractRuntimeFromClient,
} from "@parity/product-sdk/contracts";
import { devnet_asset_hub } from
  "@parity/product-sdk-descriptors/devnet-asset-hub";

const runtime = createContractRuntimeFromClient(
  client.raw.assetHub,
  devnet_asset_hub,
);

const careCircle = createContract(
  runtime,
  resolvedAddress,
  resolvedAbi,
  { signerManager: wallet },
);

const read = await careCircle.attestationCountFor.query(requestHash);
if (!read.success) throw new Error("Contract query failed");

await careCircle.attestLegitimateNeed.tx(requestHash);`,
                },
                lab: {
                    title: "Wire one read and one signed write",
                    purpose: (
                        <>
                            Keep observation permissionless and consent explicit: reading a shared rule should
                            not open a signing prompt, while changing it should happen only after a deliberate action.
                        </>
                    ),
                    file: "src/features/care-circle.ts",
                    prerequisites: [
                        <>The previous lab deployed the Care Circle package and <code>cdm.json</code> contains its Devnet address and ABI.</>,
                        <>The Product already has a selected host account; use its signer rather than importing a mnemonic into frontend code.</>,
                    ],
                    steps: [
                        {
                            where: "Editor · src/features/care-circle.ts",
                            action: <>Create the Devnet Asset Hub runtime, read the package address and ABI from the CDM output, and construct the contract with <code>&#123; signerManager: wallet &#125;</code>.</>,
                            expected: <>No address or registry value copied from Paseo, Summit or another package.</>,
                        },
                        {
                            where: "Editor · loadAttestationCount(requestHash)",
                            action: <>Call <code>attestationCountFor.query(requestHash)</code>, check <code>read.success</code>, and return the decoded value without requesting a signature.</>,
                            expected: <>Opening a Care Request displays its attestation status with no host approval dialog.</>,
                        },
                        {
                            where: "Editor · Attest button handler",
                            action: <>Call <code>attestLegitimateNeed.tx(requestHash)</code> only from the button click. Disable the button while pending and describe the exact rule being authorised.</>,
                            expected: <>One understandable signature request follows one deliberate click.</>,
                        },
                        {
                            where: "Editor · result states",
                            action: <>Render distinct messages for query failure, rejected signature, contract revert, submitted transaction and confirmed inclusion.</>,
                            expected: <>A duplicate attestation is explained as a rule violation, not “something went wrong”.</>,
                        },
                        {
                            where: "Polkadot host · two-account test",
                            action: <>Attest the same request hash with verifier account A, retry with A, then switch to verifier account B and attest once. Re-query after every included transaction.</>,
                            expected: <>The shared count progresses 0 to 1, stays 1 on duplicate A, then becomes 2 for B.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: <>Run <code>npm run build</code>.</>,
                            expected: <>The contract integration type-checks against the deployed ABI.</>,
                        },
                    ],
                    checkpoint: "Two accounts see the same attestation count, and duplicate attestation returns a clear rule violation.",
                },
                resources: [
                    {
                        title: "Call smart contracts from the SDK",
                        url: `${DOCS}/guides/platform-services-sdk/#call-smart-contracts`,
                        type: "docs",
                        description: "Contract runtime, ABI and signer integration.",
                    },
                    {
                        title: "Product SDK contracts source",
                        url: `${SDK_REPO}/tree/main/product-sdk/packages/contracts`,
                        type: "repo",
                        description: "Current implementation and examples.",
                    },
                ],
            },
        ],
    },
    {
        id: "launch",
        number: "07",
        title: "Launch for people",
        icon: "✦",
        kicker: "Launch",
        outcome: "Test, explain and distribute a Product that respects identity and privacy.",
        accent: "#00a878",
        principle: (
            <>
                A human-centred Product succeeds when people can understand it, consent, recover and leave.
                Accessibility, privacy and continuity are core functionality, not polish added after launch.
            </>
        ),
        lessons: [
            {
                id: "hero-launch",
                title: "Complete the verified launch",
                duration: "24 min",
                track: "both",
                kind: "launch",
                objective: "Demonstrate the complete Product journey with observable evidence.",
                concept: (
                    <>
                        <p>
                            A launch is a verified user journey, not a successful build command. Test with a
                            fresh account and record proof for every external boundary.
                        </p>
                        <ol className="concept-steps">
                            <li>Open the Product from its <code>.dot</code> gateway URL.</li>
                            <li>Connect an account and explain the permission request.</li>
                            <li>Create a Human Key manifest and recover it after reload.</li>
                            <li>Create a Care Request hash and attest it from a verifier account.</li>
                            <li>Verify the domain owner, bundle CID and contract package.</li>
                        </ol>
                    </>
                ),
                lab: {
                    title: "Run the release evidence checklist",
                    purpose: (
                        <>
                            Validate the Product as a human journey, not as a build artifact. The release is
                            ready only when a new person can understand consent, recover from failure and verify the network claims.
                        </>
                    ),
                    file: "Terminal + host + README.md",
                    prerequisites: [
                        <>Have the live <code>https://&lt;name&gt;.dev-dot.li</code> URL, deployed contract package and latest bundle CID ready.</>,
                        <>Recruit one tester who has not watched you build the Product; do not coach them during the first pass.</>,
                    ],
                    steps: [
                        {
                            where: "Terminal · repository root",
                            action: <>Run <code>npm run build</code>. Classify every warning as cosmetic, performance or user-blocking; record unresolved items in <code>README.md</code>.</>,
                            expected: <>The build exits successfully and no user-blocking warning is ignored.</>,
                        },
                        {
                            where: "Browser · live gateway URL",
                            action: <>Use only the keyboard to connect, create a Human Key, reload it and view the Care Request attestation state. Repeat at 375 px width and with reduced motion enabled.</>,
                            expected: <>Focus stays visible, content remains readable, and motion is not required to understand state.</>,
                        },
                        {
                            where: "Polkadot host · recovery matrix",
                            action: <>Test Reject on account/signing prompts, one offline query, missing or expired Bulletin authorisation, and a duplicate contract attestation.</>,
                            expected: <>Every failure names the failed boundary, preserves safe user input and offers one next action.</>,
                        },
                        {
                            where: "Terminal · repository root",
                            action: (
                                <>
                                    Run <code>rg -n "MNEMONIC|seed|private.key|0x[0-9a-fA-F]&#123;64&#125;" src dist</code> and manually inspect any matches.
                                </>
                            ),
                            expected: <>No mnemonic, private key or accidental personal data is present in the source or built bundle.</>,
                        },
                        {
                            where: "README.md · release summary",
                            action: <>Write five short paragraphs: person served, Product promise, architecture, live URL plus verification commands, and Devnet/privacy limitations.</>,
                            expected: <>A tester can understand what the Product proves and what it does not prove.</>,
                        },
                        {
                            where: "Fresh tester · observed journey",
                            action: <>Ask the tester to open, connect, publish, reload and inspect the attestation status without verbal help. Record where they hesitate before changing the UI.</>,
                            expected: <>The tester completes the journey and can explain where the bytes, name and shared rule live.</>,
                        },
                    ],
                    checkpoint: "A new tester completes the journey without verbal help, and every network claim has evidence.",
                },
                aiTips: [
                    {
                        type: "debug",
                        title: "Conduct a pre-launch red-team review",
                        rationale: "The final review should challenge assumptions, not repeat the happy path.",
                        prompt: `Red-team my Polkadot Products Devnet Product before launch. Review host assumptions, account switching, Result handling, network preset, storage privacy, expired Bulletin authorization, DotNS ownership, CDM package ownership, contract reverts, accessibility and secret leakage. Return blockers first, then high-value improvements.`,
                    },
                ],
                resources: [
                    {
                        title: "Test without the real host",
                        url: `${DOCS}/guides/platform-services-sdk/#test-without-the-real-host`,
                        type: "docs",
                        description: "Playwright host fixture and observable permission/signing logs.",
                    },
                    {
                        title: "Browse and discovery",
                        url: `${DOCS}/architecture/discovery/`,
                        type: "docs",
                        description: "How Products become discoverable on the Devnet.",
                    },
                ],
            },
            {
                id: "people-primitives",
                title: "Add human context, carefully",
                duration: "18 min",
                track: "deep",
                kind: "explain",
                objective: "Choose identity, personhood, money or messaging only when the Product needs it.",
                concept: (
                    <>
                        <p>The Products Devnet also exposes human-facing primitives:</p>
                        <ul className="concept-list">
                            <li><strong><code>.dot</code> identity:</strong> a human-readable name chosen by its owner.</li>
                            <li><strong>Personhood:</strong> an optional signal that one account represents a distinct person.</li>
                            <li><strong>Contextual aliases:</strong> privacy-preserving identifiers that differ between Products.</li>
                            <li><strong>CASH:</strong> direct Devnet value transfers approved through the host.</li>
                            <li><strong>Messaging:</strong> encrypted communication and call signalling through host capabilities.</li>
                        </ul>
                        <p>
                            These are product primitives, not checklist features. Ask for a stronger identity
                            signal only when abuse resistance or accountability genuinely requires it.
                        </p>
                    </>
                ),
                code: {
                    language: "typescript",
                    filename: "src/identity.ts",
                    snippet: `import { devnet_individuality } from
  "@parity/product-sdk-descriptors/devnet-individuality";

const proof = await app.wallet.signMessageWithDotNsIdentity({
  peopleChain: devnet_individuality,
  username: "alice", // omit to use the primary .dot name
  message: "Link this Human Key to my chosen .dot identity",
});

proof.username;   // exact People-chain username
proof.accountId;  // owning AccountId32
proof.signature;  // Uint8Array`,
                },
                deepDive: (
                    <>
                        <h3>Identity is progressive disclosure</h3>
                        <p>
                            Start pseudonymous. Let the person choose when a public name, contextual alias or
                            personhood tier improves the interaction. Document why each signal is requested and
                            how long the Product retains it.
                        </p>
                    </>
                ),
                aiTips: [
                    {
                        type: "explore",
                        title: "Choose the next primitive",
                        rationale: "A roadmap should follow user risk and value, not platform novelty.",
                        prompt: `My Product currently has accounts, Bulletin data, a .dot name and one contract. Compare four possible next features: .dot identity, proof of personhood, CASH payments and ephemeral messaging. For each, state the user problem solved, new trust/privacy risks, implementation dependency and a measurable success criterion. Recommend only one.`,
                    },
                ],
                resources: [
                    {
                        title: "Identity and personhood",
                        url: `${DOCS}/architecture/identity/`,
                        type: "docs",
                        description: "Current architecture, trust boundaries and privacy model.",
                    },
                    {
                        title: "Money and CASH",
                        url: `${DOCS}/architecture/money/`,
                        type: "docs",
                        description: "Devnet funding and Product money flows.",
                    },
                    {
                        title: "Messaging and calls",
                        url: `${DOCS}/architecture/messaging/`,
                        type: "docs",
                        description: "Communication capabilities and their boundaries.",
                    },
                ],
            },
        ],
    },
    {
        id: "social",
        number: "08",
        title: "Coordinate care",
        icon: "◌",
        kicker: "Care Circle",
        outcome: "Add presence, care requests, clinician attestation, conversation and CASH support without exposing medical details.",
        accent: "#0070f3",
        principle: (
            <>
                Care is a relationship, not content. Presence is voluntary, medical context stays private,
                attestation establishes a narrow trust signal and financial support expresses solidarity
                without buying reputation, priority or human worth.
            </>
        ),
        lessons: [
            {
                id: "presence-statement-store",
                title: "Show opt-in Care Circle presence",
                duration: "22 min",
                track: "deep",
                kind: "build",
                objective: "Publish a small expiring presence signal without exposing more identity than needed.",
                concept: (
                    <>
                        <p>
                            Real-time solidarity starts with a modest promise: show who is available now,
                            not where every person is forever. Statement Store is built for small, signed,
                            short-lived statements, so it fits Care Circle presence better than permanent storage.
                        </p>
                        <ul className="concept-list">
                            <li><strong>Opt-in:</strong> no presence is published until the person turns it on.</li>
                            <li><strong>Small payload:</strong> keep the JSON under 512 bytes.</li>
                            <li><strong>Expiry:</strong> stale participants disappear automatically after the TTL.</li>
                            <li><strong>Privacy:</strong> publish an alias and optional role, not precise location or medical context.</li>
                        </ul>
                    </>
                ),
                code: {
                    language: "typescript",
                    filename: "src/care/presence.ts",
                    snippet: `import {
  ChannelStore,
  StatementStoreClient,
} from "@parity/product-sdk-statement-store";

type Presence = {
  type: "presence";
  alias: string;
  status: "available" | "clinician-available" | "focused";
  role?: "member" | "clinician" | "supporter";
  updatedAt: number;
};

export async function createPresenceStore(accountAddress: string) {
  const client = new StatementStoreClient({
    appName: "humanity-care",
    defaultTtlSeconds: 30,
  });

  await client.connect({ mode: "host", accountId: [accountAddress, 42] });

  const channels = new ChannelStore<Presence>(client, {
    topic2: "care-circle-presence",
  });

  return {
    async heartbeat(alias: string, role?: Presence["role"]) {
      return channels.write(\`presence/\${accountAddress}\`, {
        type: "presence",
        alias,
        status: "available",
        role,
        updatedAt: Date.now(),
      });
    },
    readAll() {
      return [...channels.readAll().values()];
    },
    destroy() {
      channels.destroy();
      client.destroy();
    },
  };
}`,
                },
                lab: {
                    title: "Create the presence adapter",
                    purpose: (
                        <>
                            Add the smallest reusable layer for Care Circle presence. The UI can come later;
                            first prove the payload, channel and privacy boundary.
                        </>
                    ),
                    file: "src/care/presence.ts + package.json",
                    prerequisites: [
                        <>Run this LAB in the repository root; keep the Product open in a supported host for host mode.</>,
                        <>Install the Statement Store package with <code>npm install @parity/product-sdk-statement-store</code> when you implement the adapter.</>,
                    ],
                    steps: [
                        {
                            where: "Terminal · repository root",
                            action: <>Run <code>npm ls @parity/product-sdk-statement-store</code>. If it is missing, install it before writing the adapter.</>,
                            expected: <>The dependency tree shows one installed Statement Store version.</>,
                        },
                        {
                            where: "Editor · src/care/presence.ts",
                            action: <>Create the adapter from the example and keep the payload to alias, status, optional role/context and timestamp.</>,
                            expected: <>The file has no private message, exact location, email, full profile or persistent tracking ID.</>,
                        },
                        {
                            where: "Editor · UI toggle",
                            action: <>Add a presence toggle that defaults to off and calls <code>heartbeat()</code> only after the person opts in.</>,
                            expected: <>Reloading the app starts invisible; the first statement is user-triggered.</>,
                        },
                        {
                            where: "Browser · two-account test",
                            action: <>Open the Product with two accounts or two host sessions. Turn presence on in one session and verify the other can read the active alias.</>,
                            expected: <>The second session shows the alias within the polling window and removes it after the TTL.</>,
                        },
                    ],
                    checkpoint: "Presence is opt-in, expiring and visible across sessions without permanent storage.",
                },
                aiTips: [
                    {
                        type: "debug",
                        title: "Audit the presence payload",
                        rationale: "Presence becomes surveillance if the payload is too rich or too durable.",
                        prompt: `Review this Care Circle presence payload and UI flow. Check the 512-byte Statement Store limit, TTL behavior, opt-in default, alias privacy, role display, block/mute needs and stale user cleanup. Return the smallest changes that reduce tracking risk.`,
                    },
                ],
                resources: [
                    {
                        title: "Messaging and calls architecture",
                        url: `${DOCS}/architecture/messaging/`,
                        type: "docs",
                        description: "Statement Store transport, encrypted messages and call signalling.",
                    },
                    {
                        title: "Product SDK Statement Store",
                        url: `${SDK_REPO}`,
                        type: "repo",
                        description: "Source repository for Product SDK packages.",
                    },
                ],
            },
            {
                id: "help-request-stream",
                title: "Publish a care request with attestation",
                duration: "24 min",
                track: "deep",
                kind: "build",
                objective: "Publish a scoped Care Request that a clinician can attest without revealing medical details.",
                concept: (
                    <>
                        <p>
                            A good Care Request carries just enough public context for a community to coordinate
                            support: requester alias, broad category, requested amount, request hash and status.
                            It must not contain symptoms, diagnosis, prescriptions or treatment notes.
                        </p>
                        <p>
                            The trust layer is a separate clinician attestation. With the patient’s consent, a
                            doctor or recognised verifier signs that the request is legitimate. The public claim
                            is limited to legitimacy for a hash; the medical act stays private.
                        </p>
                    </>
                ),
                code: {
                    language: "typescript",
                    filename: "src/care/careRequests.ts",
                    snippet: `import { ChannelStore, StatementStoreClient } from
  "@parity/product-sdk-statement-store";

type CareRequest = {
  type: "care-request";
  id: string;
  requestHash: string;
  category: "consultation" | "medicine" | "procedure" | "travel" | "other";
  requestedCash: string;
  language: "en" | "fr";
  summary: string;
  requesterAlias: string;
  attestation?: {
    verifierAlias: string;
    statementHash: string;
    scope: "legitimate-care-need-only";
  };
  createdAt: number;
  status: "open" | "attested" | "supported" | "closed";
};

export type ClinicianAttestation = {
  type: "clinician-attestation";
  requestHash: string;
  verifierAlias: string;
  patientConsent: true;
  claim: "legitimate-care-need";
  noMedicalDetails: true;
  createdAt: number;
};

export function createCareRequestStore(client: StatementStoreClient) {
  return new ChannelStore<CareRequest>(client, {
    topic2: "care-circle-requests",
  });
}

export async function publishCareRequest(
  store: ChannelStore<CareRequest>,
  request: Omit<CareRequest, "type" | "createdAt" | "status">,
) {
  return store.write(\`care/\${request.id}\`, {
    ...request,
    type: "care-request",
    createdAt: Date.now(),
    status: "open",
  });
}`,
                },
                lab: {
                    title: "Publish a Care Request without medical disclosure",
                    purpose: (
                        <>
                            Build the trust surface for informal solidarity. The request should be public enough
                            to route support, while the clinician confirms legitimacy without revealing the
                            patient’s medical situation.
                        </>
                    ),
                    file: "src/care/careRequests.ts + Care Circle UI",
                    prerequisites: [
                        <>Complete the presence adapter LAB or reuse the same connected <code>StatementStoreClient</code>.</>,
                        <>Prepare a fake Devnet scenario only. Do not enter real medical details into the public payload.</>,
                    ],
                    steps: [
                        {
                            where: "Editor · src/care/careRequests.ts",
                            action: <>Create the request and attestation models. Keep the public request under 512 bytes and store only <code>requestHash</code>, broad category, amount, alias and status.</>,
                            expected: <>The public statement contains no diagnosis, treatment, private document URL, full legal identity or chat transcript.</>,
                        },
                        {
                            where: "Editor · Care Request form",
                            action: <>Add a consent checkbox that says the private medical context stays outside the public channel, then derive or paste a <code>requestHash</code> for the private case file.</>,
                            expected: <>A user cannot publish until they have acknowledged what becomes public.</>,
                        },
                        {
                            where: "Browser · two-account test",
                            action: <>Publish a request from one session and add a clinician attestation from another account by writing the same request with <code>status: "attested"</code>.</>,
                            expected: <>The request becomes “attested” without showing the underlying medical facts.</>,
                        },
                        {
                            where: "README.md · care boundary",
                            action: <>Document that a clinician attestation proves only legitimacy for a request hash. It is not a diagnosis, prescription, insurance decision or public medical record.</>,
                            expected: <>A learner knows what is public before pressing submit and what must remain private.</>,
                        },
                    ],
                    checkpoint: "A Care Request can be published and clinically attested without exposing medical details.",
                },
                aiTips: [
                    {
                        type: "explore",
                        title: "Design the care attestation protocol",
                        rationale: "Medical legitimacy and medical privacy must be separated before implementation.",
                        prompt: `Design a Humanity Care Commons Care Request protocol. Include public fields, private fields, clinician attestation wording, patient consent, anti-fraud checks, appeal path, retention limits and what must never be stored in Bulletin, Statement Store or contract state.`,
                    },
                ],
                resources: [
                    {
                        title: "Messaging and calls",
                        url: `${DOCS}/architecture/messaging/`,
                        type: "docs",
                        description: "Why public signals, private chat and calls should remain separate surfaces.",
                    },
                ],
            },
            {
                id: "chat-call-boundary",
                title: "Design private care conversation",
                duration: "18 min",
                track: "deep",
                kind: "build",
                objective: "Define the boundary between public Care Requests, private chat and optional calls.",
                concept: (
                    <>
                        <p>
                            Chat and calls are not just another comment box. The architecture uses encrypted
                            statements for chat and call setup, then WebRTC for media when a call is available.
                            Desktop calling may not be available, so the Product must degrade to text without
                            blocking care coordination.
                        </p>
                        <ul className="concept-list">
                            <li><strong>Public:</strong> Care Request hash, broad category, amount, attestation status and availability.</li>
                            <li><strong>Private:</strong> symptoms, prescriptions, documents, family context and conversation.</li>
                            <li><strong>Ephemeral:</strong> call setup signals and media state.</li>
                            <li><strong>Fallback:</strong> text session remains useful when calls are unavailable.</li>
                        </ul>
                    </>
                ),
                lab: {
                    title: "Write the care conversation policy",
                    purpose: (
                        <>
                            Avoid pretending that video is always available. Define the UX states and data
                            boundaries before adding a call button or asking a patient to explain sensitive details.
                        </>
                    ),
                    file: "src/care/conversationPolicy.ts + README.md",
                    prerequisites: [
                        <>Complete the Care Request LAB so there is a public request to hand off from.</>,
                        <>Read the messaging docs and note the current desktop limitation for calls.</>,
                    ],
                    steps: [
                        {
                            where: "Editor · src/care/conversationPolicy.ts",
                            action: <>Define states: <code>public-request</code>, <code>attested</code>, <code>private-chat</code>, <code>call-offered</code>, <code>call-active</code>, <code>text-fallback</code>, <code>supported</code> and <code>closed</code>.</>,
                            expected: <>Every state names what data is public, private, temporary or not stored.</>,
                        },
                        {
                            where: "Editor · UI copy",
                            action: <>Add copy for four outcomes: open private chat, invite clinician, call unavailable on this host, and continue by text.</>,
                            expected: <>The user understands why a call button may not appear or may fall back to chat.</>,
                        },
                        {
                            where: "Browser · host capability test",
                            action: <>Open the Product in the available host and verify that unsupported call states do not block the care flow.</>,
                            expected: <>A participant can still coordinate through text when calling is unavailable.</>,
                        },
                        {
                            where: "README.md · privacy section",
                            action: <>State that calls are opt-in, never auto-recorded, and require visible microphone/camera consent.</>,
                            expected: <>The Product does not imply hidden recording, hidden media capture or guaranteed video availability.</>,
                        },
                    ],
                    checkpoint: "The care flow has a private conversation model and a text fallback before video is attempted.",
                },
                aiTips: [
                    {
                        type: "understand",
                        title: "Threat-model live care coordination",
                        rationale: "Live collaboration touches privacy, consent and safety at the same time.",
                        prompt: `Threat-model a Humanity Care Commons care flow that starts from a public Statement Store Care Request and may move to encrypted chat or a WebRTC call. Identify medical privacy leaks, consent failures, coercion risks, abuse paths, desktop/mobile capability gaps and the minimum UI states needed before implementation.`,
                    },
                ],
                resources: [
                    {
                        title: "Messaging and calls architecture",
                        url: `${DOCS}/architecture/messaging/`,
                        type: "docs",
                        description: "Statement Store transport, attachment path, WebRTC and host limitations.",
                    },
                ],
            },
            {
                id: "cash-tip-flow",
                title: "Add consentful CASH support",
                duration: "22 min",
                track: "deep",
                kind: "build",
                objective: "Design a CASH support flow that helps a Care Request without buying trust or reputation.",
                concept: (
                    <>
                        <p>
                            CASH is devnet value shown to users by the Polkadot app. A Product should treat
                            payments as a host-mediated action: show the recipient, amount and reason, then let
                            the host handle approval, signing and settlement.
                        </p>
                        <p>
                            CASH can support an attested Care Request or express gratitude to the Hackademy
                            steward or a helpful builder. It must never create Builder Proofs, Epistemon evolution,
                            medical priority or reputation by itself.
                        </p>
                    </>
                ),
                code: {
                    language: "typescript",
                    filename: "src/care/cashSupport.ts",
                    snippet: `export type CashSupportIntent = {
  recipientUsername: string;
  amountCash: string;
  reason:
    | "care-request"
    | "hackademy-steward"
    | "helpful-comment"
    | "help-session";
  relatedRequestId?: string;
  relatedLessonId?: string;
};

export function createCashSupportDisclosure(intent: CashSupportIntent) {
  return {
    title: "Send CASH support",
    recipient: intent.recipientUsername,
    amount: \`\${intent.amountCash} CASH\`,
    network: "Products Devnet",
    warning:
      "CASH is devnet value. This transfer does not create Builder Proofs, Epistemon evolution, medical priority or reputation.",
  };
}`,
                },
                lab: {
                    title: "Create the CASH support disclosure",
                    purpose: (
                        <>
                            Build the consent surface before the payment integration. A person should know who
                            receives the support, why it is being sent and what it does not buy.
                        </>
                    ),
                    file: "src/care/cashSupport.ts + .env.example",
                    prerequisites: [
                        <>Add <code>VITE_HUMANITY_CARE_COMMONS_STEWARD_USERNAME=knzeng.01</code> to <code>.env.example</code> or your deployment config.</>,
                        <>Do not hardcode a raw account address into the UI while username resolution is available.</>,
                    ],
                    steps: [
                        {
                            where: "Editor · src/care/cashSupport.ts",
                            action: <>Create the support intent and disclosure model. Include recipient username, amount, reason, optional request ID, network and reputation warning.</>,
                            expected: <>The disclosure can be rendered before any host payment approval opens.</>,
                        },
                        {
                            where: "Editor · payment UI",
                            action: <>Add CASH entry points for an attested Care Request, the Hackademy steward, a helpful comment and a completed care or help session.</>,
                            expected: <>Each entry point explains the reason and lets the user cancel before approval.</>,
                        },
                        {
                            where: "Browser · manual test",
                            action: <>Open each support sheet and verify that changing the amount or cancelling does not modify Builder Proofs, Builder Power, care priority or reputation.</>,
                            expected: <>Money is support or gratitude only; learning and reputation remain evidence-based.</>,
                        },
                        {
                            where: "README.md · payments",
                            action: <>Document CASH as devnet-only value, separate from PAS fees and handled by the host/platform payment flow.</>,
                            expected: <>A learner understands that the Product does not custody funds or keys.</>,
                        },
                    ],
                    checkpoint: "The Product can explain a CASH support transfer clearly before any payment approval is requested.",
                },
                aiTips: [
                    {
                        type: "debug",
                        title: "Audit the CASH support flow",
                        rationale: "Payments create trust and UX risk even on a devnet.",
                        prompt: `Review this CASH support flow for a Polkadot Products Devnet app. Check recipient resolution, request linkage, amount display, cancellation, host approval, devnet-only wording, failure states, medical coercion risk, and whether money can influence Builder Proofs, Epistemon evolution, priority or reputation. Return blockers first.`,
                    },
                ],
                resources: [
                    {
                        title: "Money and CASH",
                        url: `${DOCS}/architecture/money/`,
                        type: "docs",
                        description: "CASH, PAS fees, Coinage and host-mediated payment expectations.",
                    },
                    {
                        title: "Get and use CASH",
                        url: `${DOCS}/guides/get-and-use-cash/`,
                        type: "docs",
                        description: "User-facing CASH flow in the Polkadot app.",
                    },
                ],
            },
        ],
    },
];

export function flatLessons(track: "fast" | "deep") {
    return modules.flatMap(module =>
        module.lessons
            .filter(lesson => track === "deep" || lesson.track !== "deep")
            .map(lesson => ({
                moduleId: module.id,
                lessonId: lesson.id,
                lesson,
                module,
            })),
    );
}

export function findLesson(moduleId: string, lessonId: string) {
    return modules.find(module => module.id === moduleId)
        ?.lessons.find(lesson => lesson.id === lessonId) ?? null;
}

export function findModule(moduleId: string) {
    return modules.find(module => module.id === moduleId) ?? null;
}

export function adjacentLessons(
    moduleId: string,
    lessonId: string,
    track: "fast" | "deep",
) {
    const flat = flatLessons(track);
    const index = flat.findIndex(entry =>
        entry.moduleId === moduleId && entry.lessonId === lessonId
    );

    return {
        prev: index > 0 ? flat[index - 1] : null,
        next: index >= 0 && index < flat.length - 1 ? flat[index + 1] : null,
    };
}
