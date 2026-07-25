import { useState, useEffect, useCallback, useRef } from "react";
import Sidebar from "./Sidebar.tsx";
import LessonView from "./LessonView.tsx";
import EpistemonWidget from "./EpistemonWidget.tsx";
import EvolutionModal from "./EvolutionModal.tsx";
import { modules, flatLessons } from "../tutorial/curriculum.tsx";
import {
    loadProgress,
    saveProgress,
    defaultProgress,
    markLessonComplete,
} from "../tutorial/progress.ts";
import { calcStage } from "../tutorial/epistemon.ts";
import {
    countBuilderProofs,
    countCoreBuilderProofs,
    findBuilderProof,
} from "../tutorial/builderProofs.ts";
import {
    getLearningSoundsEnabled,
    playLearningSound,
    setLearningSoundsEnabled,
} from "../tutorial/feedback.ts";
import type { TutorialProgress } from "../tutorial/types.ts";
import type { BuilderProofDefinition } from "../tutorial/builderProofs.ts";

export default function TutorialShell({
    account,
    initialModuleId,
    initialLessonId,
    initialTrack,
    onOpenDemo,
    onNavigateLesson,
    onTrackChange,
    onOpenCollection,
    onProgressChange,
}: {
    account: { address: string } | null;
    initialModuleId: string;
    initialLessonId: string;
    initialTrack: "fast" | "deep";
    onOpenDemo: () => void;
    onNavigateLesson: (moduleId: string, lessonId: string) => void;
    onTrackChange: (track: "fast" | "deep") => void;
    onOpenCollection: () => void;
    onProgressChange: (progress: TutorialProgress) => void;
}) {
    const [progress, setProgress] = useState<TutorialProgress>(
        defaultProgress(initialTrack, account?.address),
    );
    const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth >= 960);
    const [saving, setSaving] = useState(false);
    const [evolutionPrev, setEvolutionPrev] = useState<number | null>(null);
    const [reward, setReward] = useState<{
        proof: BuilderProofDefinition;
        power: number;
    } | null>(null);
    const [soundsEnabled, setSoundsEnabled] = useState(getLearningSoundsEnabled);
    const lessonPaneRef = useRef<HTMLElement>(null);
    const rewardTimerRef = useRef<number | null>(null);

    // Scroll to top on lesson change - covers both the inner pane and the window
    useEffect(() => {
        lessonPaneRef.current?.scrollTo({ top: 0, behavior: "instant" });
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [initialModuleId, initialLessonId]);

    // Load progress from Bulletin on mount / account change
    useEffect(() => {
        if (!account) {
            const next = defaultProgress(initialTrack);
            setProgress(next);
            onProgressChange(next);
            return;
        }
        let active = true;
        loadProgress(account.address).then(p => {
            if (!active) return;
            const next = p
                ? { ...p, track: initialTrack }
                : defaultProgress(initialTrack, account.address);
            setProgress(next);
            onProgressChange(next);
        }).catch(() => {});
        return () => {
            active = false;
        };
    // Track switches are persisted by handleTrackChange; reloading here would race
    // the just-started Bulletin write and could temporarily restore stale progress.
    }, [account?.address, onProgressChange]);

    useEffect(() => () => {
        if (rewardTimerRef.current !== null) window.clearTimeout(rewardTimerRef.current);
    }, []);

    const persistProgress = useCallback(async (next: TutorialProgress) => {
        setProgress(next);
        onProgressChange(next);
        if (!account) return;
        setSaving(true);
        try { await saveProgress(account.address, next); } catch { /* non-fatal */ }
        finally { setSaving(false); }
    }, [account?.address, onProgressChange]);

    const handleMarkComplete = useCallback((lessonId: string) => {
        const prevProofCount = countBuilderProofs(progress.completedLessons);
        const prevCoreProofCount = countCoreBuilderProofs(progress.completedLessons);
        const prevStage = calcStage(prevCoreProofCount);

        const next = markLessonComplete(progress, lessonId, account?.address);
        const newProofCount = countBuilderProofs(next.completedLessons);
        const newCoreProofCount = countCoreBuilderProofs(next.completedLessons);
        const newStage = calcStage(newCoreProofCount);
        const proof = findBuilderProof(lessonId);

        persistProgress({ ...next, lastLesson: lessonId });

        if (proof && newProofCount > prevProofCount) {
            if (soundsEnabled) {
                playLearningSound(newStage > prevStage ? "evolution" : "checkpoint");
            }

            if (newStage > prevStage && next.epistemon) {
                setEvolutionPrev(prevCoreProofCount);
                setReward(null);
            } else {
                setReward({ proof, power: newProofCount });
                if (rewardTimerRef.current !== null) {
                    window.clearTimeout(rewardTimerRef.current);
                }
                rewardTimerRef.current = window.setTimeout(() => setReward(null), 3600);
            }
        }
    }, [progress, persistProgress, account?.address, soundsEnabled]);

    const handleSoundToggle = () => {
        const next = !soundsEnabled;
        setSoundsEnabled(next);
        setLearningSoundsEnabled(next);
        if (next) playLearningSound("checkpoint");
    };

    const handleTrackChange = (track: "fast" | "deep") => {
        onTrackChange(track);
        persistProgress({ ...progress, track });
    };

    // Progress bar
    const flat = flatLessons(progress.track);
    const completedCount = flat.filter(e => progress.completedLessons.includes(e.lessonId)).length;
    const totalCount = flat.length;
    const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const proofCount = countBuilderProofs(progress.completedLessons);
    const coreProofCount = countCoreBuilderProofs(progress.completedLessons);

    const getFirstLesson = () => flat.length > 0 ? flat[0] : null;
    const currentModuleId = initialModuleId || getFirstLesson()?.moduleId || modules[0].id;
    const currentLessonId = initialLessonId || getFirstLesson()?.lessonId || modules[0].lessons[0]?.id;

    return (
        <div className="tutorial-shell">
            {/* Proof milestone modal */}
            {evolutionPrev !== null && progress.epistemon && (
                <EvolutionModal
                    data={progress.epistemon}
                    previousCount={evolutionPrev}
                    newCount={coreProofCount}
                    onClose={() => setEvolutionPrev(null)}
                />
            )}

            {reward && (
                <div className="builder-reward-toast" role="status" aria-live="polite">
                    <span className="builder-reward-icon" aria-hidden="true">⚡</span>
                    <div>
                        <strong>Builder Power +1</strong>
                        <span>{reward.proof.title} proof collected</span>
                        <small>Your Epistemon now holds {reward.power} Builder Power.</small>
                    </div>
                    <button
                        type="button"
                        onClick={() => setReward(null)}
                        aria-label="Dismiss Builder Power notification"
                    >
                        ×
                    </button>
                </div>
            )}

            {/* Toolbar */}
            <div className="tutorial-toolbar">
                <button
                    className="sidebar-toggle"
                    onClick={() => setSidebarOpen(o => !o)}
                    title={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
                    aria-label={sidebarOpen ? "Hide course navigation" : "Show course navigation"}
                    aria-expanded={sidebarOpen}
                    aria-controls="course-sidebar"
                >
                    <span aria-hidden="true">☰</span>
                </button>

                <div className="track-switcher">
                    <button
                        className={`track-btn ${progress.track === "fast" ? "track-btn--active" : ""}`}
                        onClick={() => handleTrackChange("fast")}
                        aria-pressed={progress.track === "fast"}
                    >
                        Core Build <span className="track-hint">~2.5 h</span>
                    </button>
                    <button
                        className={`track-btn ${progress.track === "deep" ? "track-btn--active" : ""}`}
                        onClick={() => handleTrackChange("deep")}
                        aria-pressed={progress.track === "deep"}
                    >
                        Hero Path <span className="track-hint">~4 h</span>
                    </button>
                </div>

                <div className="progress-bar-wrap" aria-live="polite">
                    <div
                        className="progress-bar-track"
                        role="progressbar"
                        aria-label="Course completion"
                        aria-valuemin={0}
                        aria-valuemax={totalCount}
                        aria-valuenow={completedCount}
                    >
                        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="progress-bar-label">
                        {pct}% · {completedCount}/{totalCount}
                        {saving && <span className="progress-saving"> saving…</span>}
                    </span>
                </div>

                <button
                    type="button"
                    className="sound-toggle"
                    onClick={handleSoundToggle}
                    aria-pressed={soundsEnabled}
                    title={soundsEnabled ? "Turn learning sounds off" : "Turn learning sounds on"}
                >
                    <span aria-hidden="true">{soundsEnabled ? "♪" : "♪̸"}</span>
                    <span className="sr-only">
                        Learning sounds {soundsEnabled ? "on" : "off"}
                    </span>
                </button>

                {!account && (
                    <span className="progress-nudge">Connect an account to sync progress</span>
                )}
            </div>

            <div className={`tutorial-layout ${sidebarOpen ? "tutorial-layout--sidebar" : ""}`}>
                {sidebarOpen && (
                    <aside className="sidebar" id="course-sidebar">
                        {/* Epistemon and Builder Power widget */}
                        <div className="sidebar-epistemon">
                            <EpistemonWidget
                                data={progress.epistemon}
                                proofCount={proofCount}
                                coreProofCount={coreProofCount}
                                onClick={onOpenCollection}
                            />
                        </div>
                        <Sidebar
                            progress={progress}
                            currentModuleId={currentModuleId}
                            currentLessonId={currentLessonId}
                            onSelect={onNavigateLesson}
                        />
                    </aside>
                )}

                <main className="lesson-pane" ref={lessonPaneRef}>
                    <LessonView
                        key={`${currentModuleId}-${currentLessonId}`}
                        moduleId={currentModuleId}
                        lessonId={currentLessonId}
                        progress={progress}
                        account={account}
                        onMarkComplete={handleMarkComplete}
                        onNavigate={onNavigateLesson}
                        onOpenDemo={onOpenDemo}
                    />
                </main>
            </div>
        </div>
    );
}
