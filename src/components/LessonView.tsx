import type { CSSProperties } from "react";
import type { TutorialProgress } from "../tutorial/types.ts";
import { findLesson, findModule, adjacentLessons, modules } from "../tutorial/curriculum.tsx";
import CodeBlock from "./CodeBlock.tsx";
import LabCard from "./LabCard.tsx";
import AiTipsCard from "./AiTipsCard.tsx";
import ResourceLinks from "./ResourceLinks.tsx";
import CommunitySection from "./CommunitySection.tsx";
import { findBuilderProof } from "../tutorial/builderProofs.ts";

export default function LessonView({
    moduleId,
    lessonId,
    progress,
    account,
    onMarkComplete,
    onNavigate,
    onOpenDemo,
}: {
    moduleId: string;
    lessonId: string;
    progress: TutorialProgress;
    account: { address: string } | null;
    onMarkComplete: (lessonId: string) => void;
    onNavigate: (moduleId: string, lessonId: string) => void;
    onOpenDemo: () => void;
}) {
    const lesson = findLesson(moduleId, lessonId);
    const module = findModule(moduleId);
    const { prev, next } = adjacentLessons(moduleId, lessonId, progress.track);
    const completed = progress.completedLessons.includes(lessonId);
    const builderProof = findBuilderProof(lessonId);

    if (!lesson) {
        return <div className="empty">Lesson not found.</div>;
    }

    const trackLabel =
        lesson.track === "both" ? "Both paths" :
        lesson.track === "fast" ? "Core Build" : "Hero Path";

    const kindLabel = {
        orient: "Orientation",
        build: "Hands-on tutorial",
        explain: "Explanation",
        launch: "Release checkpoint",
    }[lesson.kind];

    const modulePosition = Math.max(0, modules.findIndex(item => item.id === moduleId));

    return (
        <article className="lesson-content">
            <header className="lesson-header">
                {module && (
                    <div className="lesson-phase-line">
                        <span style={{ "--lesson-accent": module.accent } as CSSProperties}>
                            Phase {module.number}
                        </span>
                        <span>{module.kicker}</span>
                        <span>{modulePosition + 1} of {modules.length}</span>
                    </div>
                )}
                <div className="lesson-meta">
                    <span className={`lesson-kind lesson-kind--${lesson.kind}`}>{kindLabel}</span>
                    <span className="lesson-track-badge">{trackLabel}</span>
                    <span className="lesson-duration">{lesson.duration}</span>
                    {completed && <span className="lesson-done-badge">✓ Completed</span>}
                </div>
                <h1 className="lesson-title">{lesson.title}</h1>
                {module && (
                    <div className="lesson-builder-lens" aria-label="Mission and technical outcome">
                        <div className="lesson-builder-lens__mission">
                            <span>Why we build</span>
                            <p>{module.principle}</p>
                        </div>
                        <div className="lesson-builder-lens__technical">
                            <span>What you will engineer</span>
                            <p>{lesson.objective}</p>
                        </div>
                    </div>
                )}
            </header>

            {/* Core concept */}
            <div className="lesson-concept">
                {lesson.concept}
            </div>

            {/* Diagram */}
            {lesson.diagram && (
                <div className="lesson-diagram">
                    {lesson.diagram}
                </div>
            )}

            {/* Code example */}
            {lesson.code && (
                <CodeBlock
                    snippet={lesson.code.snippet}
                    filename={lesson.code.filename}
                    language={lesson.code.language}
                />
            )}

            {/* Deep dive */}
            {lesson.deepDive && (
                <details className="deep-dive">
                    <summary className="deep-dive-summary">
                        <span className="deep-dive-icon">🌊</span>
                        <span className="deep-dive-label">Why this matters</span>
                        <span className="deep-dive-sub">Architecture, trust and trade-offs</span>
                    </summary>
                    <div className="deep-dive-body">
                        {lesson.deepDive}
                    </div>
                </details>
            )}

            {/* Lab */}
            {lesson.lab && (
                <LabCard
                    title={lesson.lab.title}
                    purpose={lesson.lab.purpose}
                    file={lesson.lab.file}
                    prerequisites={lesson.lab.prerequisites}
                    steps={lesson.lab.steps}
                    checkpoint={lesson.lab.checkpoint}
                    completed={completed}
                    onComplete={() => onMarkComplete(lessonId)}
                    demo={lesson.lab.demo}
                    onOpenDemo={onOpenDemo}
                    proof={builderProof}
                />
            )}

            {/* Concept completion for lessons without a hands-on LAB */}
            {!lesson.lab && !completed && (
                <button
                    className="btn btn-primary btn-sm lesson-read-btn"
                    onClick={() => onMarkComplete(lessonId)}
                >
                    Mark concept understood
                </button>
            )}

            {/* AI Tips */}
            {lesson.aiTips && lesson.aiTips.length > 0 && (
                <AiTipsCard tips={lesson.aiTips} />
            )}

            {/* Resources */}
            {lesson.resources && lesson.resources.length > 0 && (
                <ResourceLinks resources={lesson.resources} />
            )}

            {/* Community */}
            <CommunitySection lessonId={lessonId} account={account} />

            {/* Navigation */}
            <nav className="lesson-nav">
                {prev ? (
                    <button
                        className="lesson-nav-card lesson-nav-card--prev"
                        onClick={() => onNavigate(prev.moduleId, prev.lessonId)}
                        aria-label={`Previous lesson: ${prev.lesson.title}`}
                    >
                        <span className="lesson-nav-direction" aria-hidden="true">Previous</span>
                        <span className="lesson-nav-title">
                            <span className="lesson-nav-arrow" aria-hidden="true">←</span>
                            <span className="lesson-nav-label">{prev.lesson.title}</span>
                        </span>
                    </button>
                ) : <span className="lesson-nav-spacer" aria-hidden="true" />}

                {next ? (
                    <button
                        className="lesson-nav-card lesson-nav-card--next"
                        onClick={() => onNavigate(next.moduleId, next.lessonId)}
                        aria-label={`Next lesson: ${next.lesson.title}`}
                    >
                        <span className="lesson-nav-direction" aria-hidden="true">Next</span>
                        <span className="lesson-nav-title">
                            <span className="lesson-nav-label">{next.lesson.title}</span>
                            <span className="lesson-nav-arrow" aria-hidden="true">→</span>
                        </span>
                    </button>
                ) : (
                    <div className="lesson-finish">
                        Final checkpoint reached. Verify the complete Product journey.
                    </div>
                )}
            </nav>
        </article>
    );
}
