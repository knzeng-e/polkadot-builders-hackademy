import { useState, useEffect, useCallback, useId } from "react";
import CommentCard from "./CommentCard.tsx";
import CommentForm from "./CommentForm.tsx";
import {
    getCommunityIndexStatus,
    loadCommunityComments,
    type CommunityIndexStatus,
} from "../tutorial/community.ts";
import type { CommentEntry } from "../tutorial/types.ts";

export default function CommunitySection({
    lessonId,
    account,
}: {
    lessonId: string;
    account: { address: string } | null;
}) {
    const [open, setOpen] = useState(false);
    const [comments, setComments] = useState<CommentEntry[]>([]);
    const [indexStatus, setIndexStatus] = useState<CommunityIndexStatus>(getCommunityIndexStatus);
    const [loading, setLoading] = useState(false);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [showAll, setShowAll] = useState(false);
    const bodyId = useId();

    const refresh = useCallback(async () => {
        setLoading(true);
        setLoadError(null);
        try {
            const { entries, status } = await loadCommunityComments(lessonId);
            setIndexStatus(status);
            setComments(entries);
        } catch (error) {
            setLoadError(error instanceof Error ? error.message : "Discussion could not be loaded.");
        }
        finally { setLoading(false); }
    }, [lessonId]);

    useEffect(() => {
        if (open) refresh();
    }, [open, refresh]);

    const visible = showAll ? comments : comments.slice(0, 5);

    return (
        <div className="community-section">
            <button
                type="button"
                className="community-toggle"
                onClick={() => setOpen(o => !o)}
                aria-expanded={open}
                aria-controls={bodyId}
            >
                <span className="community-toggle-icon" aria-hidden="true">💬</span>
                <span className="community-toggle-label">Community</span>
                <span className={`community-preview-badge ${indexStatus.shared ? "community-preview-badge--shared" : ""}`}>
                    {indexStatus.shared ? "Shared index" : "Local recovery"}
                </span>
                {comments.length > 0 && (
                    <span className="community-count" aria-label={`${comments.length} contributions`}>
                        {comments.length}
                    </span>
                )}
                <span className="community-toggle-chevron" aria-hidden="true">{open ? "▲" : "▼"}</span>
            </button>

            {open && (
                <div className="community-body" id={bodyId}>
                    <div className="community-context">
                        <strong>{indexStatus.label}</strong>
                        <p>
                            {indexStatus.description}
                        </p>
                        {indexStatus.reason && (
                            <div className="community-index-warning">
                                {indexStatus.reason}
                            </div>
                        )}
                        {indexStatus.activation && (
                            <div className="community-activation-card" aria-label="Shared Community activation">
                                <strong>Activate the shared Hacker Space</strong>
                                <ol>
                                    <li>
                                        Check CDM tooling and signer with{" "}
                                        <code>{indexStatus.activation.setupCommand}</code> then{" "}
                                        <code>{indexStatus.activation.accountCommand}</code>.
                                    </li>
                                    <li>
                                        Build and deploy with{" "}
                                        <code>{indexStatus.activation.buildCommand}</code> then{" "}
                                        <code>{indexStatus.activation.deployCommand}</code>.
                                    </li>
                                    <li>
                                        Install the registry package with{" "}
                                        <code>{indexStatus.activation.installCommand}</code>, then verify with{" "}
                                        <code>{indexStatus.activation.verifyCommand}</code>.
                                    </li>
                                    <li>
                                        Rebuild and redeploy the Product so learners receive the shared index config.
                                    </li>
                                </ol>
                                <span>Full runbook: <code>{indexStatus.activation.docsPath}</code></span>
                            </div>
                        )}
                        <ul className="community-data-boundaries">
                            <li>Public: lesson ID, author account, category, CID pointer and timestamp.</li>
                            <li>Public: the message body and resource URL stored at the Bulletin CID.</li>
                            <li>Never post: secrets, seed phrases, medical details or private chat transcripts.</li>
                        </ul>
                    </div>

                    {loadError ? (
                        <div className="community-load-error" role="alert">
                            <strong>Discussion unavailable</strong>
                            <span>{loadError}</span>
                            <button type="button" className="btn btn-ghost btn-sm" onClick={refresh}>
                                Retry
                            </button>
                        </div>
                    ) : loading ? (
                        <div className="community-loading">Loading discussions…</div>
                    ) : comments.length === 0 ? (
                        <div className="community-empty">
                            <strong>No contributions yet</strong>
                            <span>Share a tested tip, ask a precise question, or add a source for this lesson.</span>
                        </div>
                    ) : (
                        <>
                            <div className="community-list">
                                {visible.map(entry => (
                                    <CommentCard
                                        key={entry.index}
                                        entry={entry}
                                        lessonId={lessonId}
                                        onUpvoted={refresh}
                                    />
                                ))}
                            </div>
                            {comments.length > 5 && !showAll && (
                                <button
                                    type="button"
                                    className="community-load-more"
                                    onClick={() => setShowAll(true)}
                                >
                                    Show {comments.length - 5} more
                                </button>
                            )}
                        </>
                    )}

                    {account ? (
                        <>
                            {!showForm ? (
                                <button
                                    type="button"
                                    className="btn btn-ghost btn-sm community-add-btn"
                                    onClick={() => setShowForm(true)}
                                >
                                    + Add a contribution
                                </button>
                            ) : (
                                <CommentForm
                                    lessonId={lessonId}
                                    authorAddress={account.address}
                                    indexStatus={indexStatus}
                                    onPosted={() => { setShowForm(false); refresh(); }}
                                />
                            )}
                        </>
                    ) : (
                        <div className="community-no-account">
                            Connect an account to contribute to this lesson's discussion.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
