import cdmJson from "../../cdm.json";
import { getStorageClient, signerManager, uploadSmallContentToBulletin } from "../utils.ts";
import type { CdmJson } from "@parity/product-sdk/contracts";
import type {
    CommentContent,
    CommentEntry,
    CommentType,
    CommunityIndexSource,
} from "./types.ts";

const COMMENT_TYPE_MAP: Record<CommentType, number> = {
    question: 0, tip: 1, resource: 2, correction: 3, experience: 4,
};
const COMMENT_TYPE_RMAP: CommentType[] = [
    "question", "tip", "resource", "correction", "experience",
];

const COMMUNITY_CONTRACT_LIBRARY = "@tutorial/community";

export type CommunityIndexStatus = {
    source: CommunityIndexSource;
    shared: boolean;
    label: string;
    description: string;
    reason?: string;
    activation?: {
        setupCommand: string;
        accountCommand: string;
        buildCommand: string;
        deployCommand: string;
        installCommand: string;
        verifyCommand: string;
        docsPath: string;
    };
};

export type CommunityLoadResult = {
    entries: CommentEntry[];
    status: CommunityIndexStatus;
};

type CommunityContractConfig = {
    address?: unknown;
    abi?: unknown;
};

type QueryMethod<TValue = unknown> = {
    query: (...args: unknown[]) => Promise<{ success: boolean; value?: TValue }>;
};

type TxMethod = {
    tx: (...args: unknown[]) => Promise<unknown>;
};

type CommunityContract = Record<string, unknown>;

function communityContractConfig(): CommunityContractConfig | null {
    const contracts = (cdmJson as { contracts?: Record<string, CommunityContractConfig> }).contracts;
    return contracts?.[COMMUNITY_CONTRACT_LIBRARY] ?? null;
}

function hasUsableCommunityContract(): boolean {
    const config = communityContractConfig();
    return (
        typeof config?.address === "string" &&
        /^0x[a-fA-F0-9]{40}$/.test(config.address) &&
        Array.isArray(config.abi) &&
        config.abi.length > 0
    );
}

export function getCommunityIndexStatus(): CommunityIndexStatus {
    if (hasUsableCommunityContract()) {
        return {
            source: "shared-contract",
            shared: true,
            label: "Shared Devnet index",
            description:
                "Comment bodies live on Bulletin; the Community contract stores the lesson index, CID pointer and upvote count so another account can reload them.",
        };
    }

    return {
        source: "local-recovery",
        shared: false,
        label: "Local recovery index",
        description:
            "Comment bodies are written to Bulletin, but this checkout has no configured Community contract address and ABI yet. The lesson index is kept on this device until CDM deployment is complete.",
        reason: "Maintainer action required: build, deploy, install and verify @tutorial/community with CDM, then redeploy the Product.",
        activation: {
            setupCommand: "npm run contracts:setup",
            accountCommand: "npm run contracts:account",
            buildCommand: "npm run contracts:build",
            deployCommand: "npm run contracts:deploy",
            installCommand: "npm run contracts:install",
            verifyCommand: "npm run verify:community",
            docsPath: "docs/COMMUNITY_SHARED_INDEX.md",
        },
    };
}

let communityContractPromise: Promise<unknown> | null = null;

function getContractMethod<T>(contract: CommunityContract, methodName: string, legacyName?: string): T {
    const method = contract[methodName] ?? (legacyName ? contract[legacyName] : undefined);
    if (!method) {
        throw new Error(`The installed Community contract ABI does not expose ${methodName}. Run npm run contracts:install after deploying the latest @tutorial/community package.`);
    }

    return method as T;
}

async function getCommunityContract(): Promise<CommunityContract> {
    if (!hasUsableCommunityContract()) {
        throw new Error(getCommunityIndexStatus().reason);
    }

    if (!communityContractPromise) {
        communityContractPromise = Promise.all([
            import("@parity/product-sdk/chain"),
            import("@parity/product-sdk/contracts"),
            import("@parity/product-sdk-descriptors/devnet-asset-hub"),
        ]).then(async ([chain, contracts, descriptors]) => {
            const chains = await chain.getChainAPI("devnet");
            const manager = contracts.ContractManager.fromClient(
                cdmJson as unknown as CdmJson,
                chains.raw.assetHub,
                descriptors.devnet_asset_hub,
                { signerManager },
            );
            return manager.getContract(COMMUNITY_CONTRACT_LIBRARY);
        });
    }

    return communityContractPromise as Promise<CommunityContract>;
}

// ─── Bulletin content storage ───────────────────────────────────────

export async function uploadComment(content: CommentContent): Promise<string> {
    const bytes = new TextEncoder().encode(JSON.stringify(content));
    return uploadSmallContentToBulletin(bytes);
}

export async function fetchCommentContent(cid: string): Promise<CommentContent | null> {
    try {
        const client = await getStorageClient();
        const fetched = await client.fetchBytes(cid);
        if (!fetched.ok) return null;
        return JSON.parse(new TextDecoder().decode(fetched.value)) as CommentContent;
    } catch {
        return null;
    }
}

// ─── Local index (localStorage, per lesson) ─────────────────────────
// Format: lesson-comments:<lessonId> → JSON array of CommentEntry (without content)

const LOCAL_KEY = (lessonId: string) => `lesson-comments:${lessonId}`;

export function loadLocalComments(lessonId: string): CommentEntry[] {
    try {
        const raw = localStorage.getItem(LOCAL_KEY(lessonId));
        if (raw) {
            return (JSON.parse(raw) as CommentEntry[]).map(entry => ({
                ...entry,
                source: entry.source ?? "local-recovery",
                moderationStatus: entry.moderationStatus ?? "visible",
            }));
        }
    } catch { /* fall through */ }
    return [];
}

function saveLocalComments(lessonId: string, entries: CommentEntry[]) {
    localStorage.setItem(LOCAL_KEY(lessonId), JSON.stringify(entries));
}

function rememberEntries(lessonId: string, entries: CommentEntry[]) {
    const existing = loadLocalComments(lessonId);
    const merged = new Map<string, CommentEntry>();

    for (const entry of existing) merged.set(entry.cid, entry);
    for (const entry of entries) {
        const previous = merged.get(entry.cid);
        merged.set(entry.cid, { ...previous, ...entry, content: entry.content ?? previous?.content });
    }

    saveLocalComments(lessonId, [...merged.values()]);
}

function normaliseAccount(value: unknown): string {
    if (typeof value === "string") return value;
    if (value && typeof value === "object" && "toString" in value) return value.toString();
    return "unknown-author";
}

function normaliseNumber(value: unknown, fallback = 0): number {
    if (typeof value === "number") return value;
    if (typeof value === "bigint") return Number(value);
    if (typeof value === "string") {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : fallback;
    }
    return fallback;
}

function normaliseContractEntry(raw: unknown, index: number): CommentEntry {
    const tuple = Array.isArray(raw) ? raw : [];
    const object = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
    const commentType = normaliseNumber(
        object.comment_type ?? object.commentType ?? tuple[2],
        0,
    );

    return {
        index,
        author: normaliseAccount(object.author ?? tuple[0]),
        cid: String(object.cid ?? tuple[1] ?? ""),
        type: COMMENT_TYPE_RMAP[commentType] ?? "tip",
        timestamp: normaliseNumber(object.timestamp ?? tuple[3], Date.now()),
        upvotes: normaliseNumber(object.upvotes ?? tuple[4], 0),
        source: "shared-contract",
        moderationStatus: "visible",
    };
}

async function hydrateEntries(entries: CommentEntry[]): Promise<CommentEntry[]> {
    return Promise.all(
        entries.map(async (entry) => {
            if (entry.content) return entry;
            const content = await fetchCommentContent(entry.cid);
            return content ? { ...entry, content } : entry;
        }),
    );
}

async function loadContractComments(lessonId: string): Promise<CommentEntry[]> {
    const contract = await getCommunityContract();
    const getComments = getContractMethod<QueryMethod>(contract, "getComments", "get_comments");
    const read = await getComments.query(lessonId);
    if (!read.success) {
        throw new Error("The shared Community index query failed. Retry from the Community panel.");
    }

    const rawEntries = Array.isArray(read.value) ? read.value : [];
    const entries = await hydrateEntries(rawEntries.map(normaliseContractEntry));
    rememberEntries(lessonId, entries);
    return entries;
}

// ─── Post a comment ──────────────────────────────────────────────────

export async function postComment(
    lessonId: string,
    text: string,
    type: CommentType,
    authorAddress: string,
    resources?: Array<{ title: string; url: string }>,
): Promise<CommentEntry> {
    const content: CommentContent = {
        schemaVersion: 1,
        lessonId,
        author: authorAddress,
        text,
        type,
        resources,
        timestamp: Date.now(),
        visibility: "public",
    };

    // 1. Upload to Bulletin
    const cid = await uploadComment(content);

    if (hasUsableCommunityContract()) {
        const contract = await getCommunityContract();
        const post = getContractMethod<TxMethod>(contract, "post");
        await post.tx(lessonId, cid, COMMENT_TYPE_MAP[type]);
        const entries = await loadContractComments(lessonId);
        const posted = entries.find(entry => entry.cid === cid);
        if (!posted) {
            throw new Error("The post was uploaded, but the shared Community index did not reload it yet. Retry the Community panel before posting again.");
        }
        return posted;
    }

    // 2. Build entry
    const existing = loadLocalComments(lessonId);
    const entry: CommentEntry = {
        index: existing.length,
        author: authorAddress,
        cid,
        type,
        timestamp: content.timestamp,
        upvotes: 0,
        source: "local-recovery",
        moderationStatus: "visible",
        content,
    };

    // 3. Store in local index
    saveLocalComments(lessonId, [...existing, entry]);

    return entry;
}

// ─── Load comments for a lesson ──────────────────────────────────────
// Reads the shared contract index when CDM has installed one, otherwise the local
// recovery index. In both cases, comment bodies hydrate from Bulletin by CID.

export async function loadCommunityComments(lessonId: string): Promise<CommunityLoadResult> {
    const status = getCommunityIndexStatus();
    if (status.shared) {
        const entries = await loadContractComments(lessonId);
        return { entries: entries.sort((a, b) => b.upvotes - a.upvotes), status };
    }

    const entries = loadLocalComments(lessonId);
    if (entries.length === 0) return { entries: [], status };

    // Hydrate content from Bulletin for any entry that doesn't have it
    const hydrated = await hydrateEntries(entries);

    return { entries: hydrated.sort((a, b) => b.upvotes - a.upvotes), status };
}

export async function loadComments(lessonId: string): Promise<CommentEntry[]> {
    return (await loadCommunityComments(lessonId)).entries;
}

// ─── Upvote ─────────────────────────────────────────────────────────

export async function upvoteComment(lessonId: string, index: number): Promise<void> {
    if (hasUsableCommunityContract()) {
        const contract = await getCommunityContract();
        const upvote = getContractMethod<TxMethod>(contract, "upvote");
        await upvote.tx(lessonId, index);
        return;
    }

    const entries = loadLocalComments(lessonId);
    const updated = entries.map(e =>
        e.index === index ? { ...e, upvotes: e.upvotes + 1 } : e
    );
    saveLocalComments(lessonId, updated);
}

export { COMMENT_TYPE_MAP, COMMENT_TYPE_RMAP };
