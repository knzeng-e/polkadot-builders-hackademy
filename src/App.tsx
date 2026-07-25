import { useState, useEffect } from "react";
import { isInsideContainerSync } from "@parity/product-sdk/host";
import { useSignerState, signerManager, short } from "./utils.ts";
import Landing from "./pages/Landing.tsx";
import SoloGame from "./pages/SoloGame.tsx";
import Collection from "./pages/Collection.tsx";
import TutorialShell from "./components/TutorialShell.tsx";
import { modules } from "./tutorial/curriculum.tsx";
import { loadProgress } from "./tutorial/progress.ts";
import type { TutorialProgress } from "./tutorial/types.ts";

type View =
    | { page: "landing" }
    | { page: "lesson"; moduleId: string; lessonId: string; track: "fast" | "deep" }
    | { page: "solo"; returnTo?: { moduleId: string; lessonId: string; track: "fast" | "deep" } }
    | { page: "collection" };

export default function App() {
    const { status, accounts, selectedAccount, error } = useSignerState();

    useEffect(() => {
        signerManager.connect(isInsideContainerSync() ? "host" : "dev").then(result => {
            if (result.ok && result.value.length > 0) {
                signerManager.selectAccount(result.value[0].address);
            }
        });
    }, []);

    const account = selectedAccount;
    const [view, setView] = useState<View>({ page: "landing" });
    const [lastLesson, setLastLesson] = useState<{
        moduleId: string;
        lessonId: string;
        track: "fast" | "deep";
    } | null>(null);
    const [cachedProgress, setCachedProgress] = useState<TutorialProgress | null>(null);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, [view.page]);

    useEffect(() => {
        setCachedProgress(null);
        if (!account) return;
        let active = true;
        loadProgress(account.address).then(p => {
            if (!p || !active) return;
            setCachedProgress(p);
            if (!p.lastLesson) return;
            for (const mod of modules) {
                const found = mod.lessons.find(l => l.id === p.lastLesson);
                if (found) {
                    setLastLesson({ moduleId: mod.id, lessonId: found.id, track: p.track });
                    break;
                }
            }
        }).catch(() => {});
        return () => {
            active = false;
        };
    }, [account?.address]);

    if (status === "connecting") {
        return (
            <main className="academy-boot" aria-live="polite">
                <span className="brand-mark" aria-hidden="true">P</span>
                <p>Preparing your Product workspace…</p>
                <span>Connecting to the available account provider.</span>
            </main>
        );
    }

    const goLanding = () => setView({ page: "landing" });
    const currentTrack = view.page === "lesson" ? view.track
        : view.page === "solo" && view.returnTo ? view.returnTo.track
        : "fast";

    const startTrack = (track: "fast" | "deep") => {
        const firstMod = modules[0];
        const firstLesson = firstMod.lessons.find(l =>
            track === "deep" || l.track !== "deep"
        );
        if (firstLesson) {
            setLastLesson({ moduleId: firstMod.id, lessonId: firstLesson.id, track });
            setView({ page: "lesson", moduleId: firstMod.id, lessonId: firstLesson.id, track });
        }
    };

    const navigateLesson = (moduleId: string, lessonId: string) => {
        setLastLesson({ moduleId, lessonId, track: currentTrack });
        setView({ page: "lesson", moduleId, lessonId, track: currentTrack });
    };

    const changeTrack = (track: "fast" | "deep") => {
        if (view.page !== "lesson") return;
        setLastLesson({ moduleId: view.moduleId, lessonId: view.lessonId, track });
        setView({ ...view, track });
    };

    const openDemo = (returnTo?: { moduleId: string; lessonId: string; track: "fast" | "deep" }) => {
        setView({ page: "solo", returnTo });
    };

    const returnFromDemo = () => {
        if (view.page === "solo" && view.returnTo) {
            setView({ page: "lesson", moduleId: view.returnTo.moduleId, lessonId: view.returnTo.lessonId, track: view.returnTo.track });
        } else {
            setView({ page: "landing" });
        }
    };

    const isLesson = view.page === "lesson";
    const isSolo = view.page === "solo";
    const isCollection = view.page === "collection";

    return (
        <>
            <a className="skip-link" href="#main-content">Skip to course content</a>
            <header className={`app-header ${isLesson ? "header--wide" : ""}`}>
                <div className="header-left">
                    <button className="brand-lockup" onClick={goLanding} aria-label="Product Builders Hackademy home">
                        <span className="brand-mark" aria-hidden="true">P</span>
                        <span className="brand-copy">
                            <strong>Product Builders</strong>
                            <small>Hackademy · Products Devnet</small>
                        </span>
                    </button>
                    {(isLesson || isCollection) && (
                        <button className="back-btn" onClick={goLanding}>← Course overview</button>
                    )}
                </div>
                <div className="header-right">
                    <a
                        className="header-docs-link"
                        href="https://docs.polkadotcommunity.foundation/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Official docs ↗
                    </a>
                    {accounts.length > 0 ? (
                        <label className="account-control">
                            <span className="sr-only">Active Product account</span>
                            <span className="account-status-dot" aria-hidden="true" />
                            <select
                                className="account-select"
                                aria-label="Active Product account"
                                value={account?.address ?? ""}
                                onChange={e => signerManager.selectAccount(e.target.value)}
                            >
                                {accounts.map(acc => (
                                    <option key={acc.address} value={acc.address}>
                                        {acc.name ?? short(acc.address)} · {acc.source}
                                    </option>
                                ))}
                            </select>
                        </label>
                    ) : (
                        <span className="account-unavailable">{error?.message ?? "No Product account"}</span>
                    )}
                </div>
            </header>

            <div id="main-content">
                {isSolo && (
                    <button className="back-btn demo-back-btn" onClick={returnFromDemo}>← Back to the course</button>
                )}

                {view.page === "landing" && (
                    <div className="academy-page">
                        <Landing
                            onStart={startTrack}
                            onResume={lastLesson ? () => setView({
                                page: "lesson",
                                moduleId: lastLesson.moduleId,
                                lessonId: lastLesson.lessonId,
                                track: lastLesson.track,
                            }) : undefined}
                            lastLesson={lastLesson?.lessonId}
                        />
                    </div>
                )}

                {view.page === "lesson" && (
                    <TutorialShell
                        account={account}
                        initialModuleId={view.moduleId}
                        initialLessonId={view.lessonId}
                        initialTrack={view.track}
                        onOpenDemo={() => openDemo({ moduleId: view.moduleId, lessonId: view.lessonId, track: view.track })}
                        onNavigateLesson={navigateLesson}
                        onTrackChange={changeTrack}
                        onOpenCollection={() => setView({ page: "collection" })}
                        onProgressChange={setCachedProgress}
                    />
                )}

                {view.page === "solo" && account && (
                    <div className="page-narrow">
                        <SoloGame account={account} onDone={returnFromDemo} />
                    </div>
                )}
                {view.page === "solo" && !account && (
                    <div className="empty">Connect a Product account to inspect the sample.</div>
                )}

                {view.page === "collection" && (
                    <div className="page-narrow page-narrow--collection">
                        <Collection
                            progress={cachedProgress}
                            accountAddress={account?.address}
                        />
                    </div>
                )}
            </div>
        </>
    );
}
