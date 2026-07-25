import { getStorageClient } from "../utils.ts";
import type { TutorialProgress } from "./types.ts";
import { createEpistemonData } from "./epistemon.ts";

const PROGRESS_KEY = (addr: string) => `tutorial-progress:${addr}`;
const PROGRESS_CACHE_KEY = (addr: string) => `tutorial-progress-cache:${addr}`;

function normalizeProgress(address: string, value: TutorialProgress): TutorialProgress {
    return {
        ...value,
        track: value.track === "deep" ? "deep" : "fast",
        completedLessons: Array.isArray(value.completedLessons) ? value.completedLessons : [],
        lastLesson: typeof value.lastLesson === "string" ? value.lastLesson : "",
        startedAt: typeof value.startedAt === "number" ? value.startedAt : Date.now(),
        epistemon: value.epistemon ?? createEpistemonData(address, 0),
    };
}

function readCachedProgress(address: string): TutorialProgress | null {
    try {
        const cached = localStorage.getItem(PROGRESS_CACHE_KEY(address));
        return cached ? normalizeProgress(address, JSON.parse(cached) as TutorialProgress) : null;
    } catch {
        return null;
    }
}

function cacheProgress(address: string, progress: TutorialProgress): void {
    try {
        localStorage.setItem(PROGRESS_CACHE_KEY(address), JSON.stringify(progress));
    } catch {
        // Bulletin remains canonical; a local recovery copy is best effort only.
    }
}

export async function loadProgress(address: string): Promise<TutorialProgress | null> {
    try {
        const cid = localStorage.getItem(PROGRESS_KEY(address));
        if (cid) {
            const client = await getStorageClient();
            const fetched = await client.fetchBytes(cid);
            if (!fetched.ok) throw fetched.error;
            const progress = normalizeProgress(
                address,
                JSON.parse(new TextDecoder().decode(fetched.value)) as TutorialProgress,
            );
            cacheProgress(address, progress);
            return progress;
        }
    } catch { /* fall through */ }
    return readCachedProgress(address);
}

export async function saveProgress(address: string, progress: TutorialProgress): Promise<void> {
    const normalized = normalizeProgress(address, progress);
    cacheProgress(address, normalized);
    const bytes = new TextEncoder().encode(JSON.stringify(normalized));
    const client = await getStorageClient();
    const result = await client.store(bytes).send();
    if (!result.cid) throw new Error("upload returned no CID");
    localStorage.setItem(PROGRESS_KEY(address), result.cid.toString());
}

export function defaultProgress(
    track: "fast" | "deep" = "fast",
    address?: string,
): TutorialProgress {
    return {
        track,
        completedLessons: [],
        lastLesson: "",
        startedAt: Date.now(),
        epistemon: address ? createEpistemonData(address, 0) : undefined,
    };
}

export function markLessonComplete(
    progress: TutorialProgress,
    lessonId: string,
    address?: string,
): TutorialProgress {
    if (progress.completedLessons.includes(lessonId)) return progress;
    const next: TutorialProgress = {
        ...progress,
        completedLessons: [...progress.completedLessons, lessonId],
        lastLesson: lessonId,
    };
    // Older progress records gain their account-derived Epistemon without losing history.
    if (!next.epistemon && address) {
        next.epistemon = createEpistemonData(address, 0);
    }
    return next;
}
