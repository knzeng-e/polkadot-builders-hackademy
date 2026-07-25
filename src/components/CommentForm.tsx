import { useId, useState } from "react";
import { postComment, type CommunityIndexStatus } from "../tutorial/community.ts";
import type { CommentType } from "../tutorial/types.ts";
import {
    BULLETIN_AUTHORIZATION_URL,
    BulletinAuthorizationRequiredError,
} from "../utils.ts";

const TYPES: Array<{ value: CommentType; label: string; icon: string }> = [
    { value: "question",   label: "Question",   icon: "❓" },
    { value: "tip",        label: "Tip",        icon: "💡" },
    { value: "resource",   label: "Resource",   icon: "📖" },
    { value: "correction", label: "Correction", icon: "✏️" },
    { value: "experience", label: "Experience", icon: "⭐" },
];

type FormError = {
    title: string;
    message: string;
    authorizationAddress?: string;
};

function describePostError(error: unknown): FormError {
    if (error instanceof BulletinAuthorizationRequiredError) {
        return {
            title: "Storage authorisation required",
            message:
                "Bulletin uses a finite on-chain quota instead of charging per upload. Authorise the selected SS58 account on Products Devnet, then retry this post.",
            authorizationAddress: error.address,
        };
    }

    const message = error instanceof Error ? error.message : String(error);
    if (/panicked|Option::unwrap|wasm-node|platform\.rs/i.test(message)) {
        return {
            title: "The Polkadot host could not complete the request",
            message:
                "Your text is still here. Close the permission window, update or reopen the Polkadot host, then retry. If it repeats, copy this error when reporting the host issue.",
        };
    }

    if (/reject|denied|cancel/i.test(message)) {
        return {
            title: "Post cancelled",
            message: "No content was written. Review the request and press Post when you are ready to try again.",
        };
    }

    return {
        title: "The contribution was not stored",
        message:
            message || "Check the host connection and the selected account, then retry.",
    };
}

export default function CommentForm({
    lessonId,
    authorAddress,
    indexStatus,
    onPosted,
}: {
    lessonId: string;
    authorAddress: string;
    indexStatus: CommunityIndexStatus;
    onPosted: () => void;
}) {
    const [type, setType] = useState<CommentType>("tip");
    const [text, setText] = useState("");
    const [resourceUrl, setResourceUrl] = useState("");
    const [resourceTitle, setResourceTitle] = useState("");
    const [posting, setPosting] = useState(false);
    const [error, setError] = useState<FormError | null>(null);
    const messageId = useId();
    const resourceUrlId = useId();
    const resourceTitleId = useId();

    const submit = async () => {
        if (!text.trim()) return;

        if (resourceUrl.trim()) {
            try {
                const url = new URL(resourceUrl.trim());
                if (!["http:", "https:"].includes(url.protocol)) throw new Error();
            } catch {
                setError({
                    title: "Check the resource URL",
                    message: "Use a complete http:// or https:// address, or leave the resource field empty.",
                });
                return;
            }
        }

        setPosting(true);
        setError(null);
        try {
            const resources = resourceUrl.trim()
                ? [{ title: resourceTitle.trim() || resourceUrl, url: resourceUrl.trim() }]
                : undefined;
            await postComment(lessonId, text.trim(), type, authorAddress, resources);
            setText("");
            setResourceUrl("");
            setResourceTitle("");
            onPosted();
        } catch (e) {
            setError(describePostError(e));
        } finally {
            setPosting(false);
        }
    };

    return (
        <div className="comment-form" aria-busy={posting}>
            <div className="comment-form-intro">
                <strong>Contribute to this lesson</strong>
                <span>
                    Your message is public and content-addressed. Do not include secrets,
                    medical details or private support conversations.
                </span>
                <small>
                    {indexStatus.shared
                        ? "Flow: message body → Bulletin CID; lesson index → Community contract."
                        : "Flow: message body → Bulletin CID; lesson index → local recovery cache until the Community contract is deployed."}
                </small>
            </div>

            <div className="comment-form-type-row" role="group" aria-label="Contribution type">
                {TYPES.map(t => (
                    <button
                        type="button"
                        key={t.value}
                        className={`comment-type-btn ${type === t.value ? "comment-type-btn--active" : ""}`}
                        onClick={() => setType(t.value)}
                        aria-pressed={type === t.value}
                    >
                        <span aria-hidden="true">{t.icon}</span> {t.label}
                    </button>
                ))}
            </div>

            <label className="comment-label" htmlFor={messageId}>
                Message <span>required</span>
            </label>
            <textarea
                id={messageId}
                className="comment-textarea"
                placeholder={
                    type === "question" ? "What's unclear about this lesson?" :
                    type === "tip" ? "Share a tip that helped you…" :
                    type === "resource" ? "Describe the resource you're sharing…" :
                    type === "correction" ? "What needs to be corrected?" :
                    "Share your experience building this…"
                }
                value={text}
                onChange={e => setText(e.target.value)}
                rows={3}
                maxLength={1000}
                aria-invalid={Boolean(error)}
            />
            <div className="comment-character-count" aria-live="polite">
                {text.length} / 1000
            </div>

            <div className="comment-form-resource">
                <label className="comment-label" htmlFor={resourceUrlId}>
                    Supporting resource <span>optional</span>
                </label>
                <input
                    id={resourceUrlId}
                    className="comment-input"
                    type="url"
                    inputMode="url"
                    placeholder="https://docs.example.org/guide"
                    value={resourceUrl}
                    onChange={e => setResourceUrl(e.target.value)}
                />
                {resourceUrl && (
                    <>
                        <label className="comment-label" htmlFor={resourceTitleId}>
                            Resource title <span>optional</span>
                        </label>
                        <input
                            id={resourceTitleId}
                            className="comment-input"
                            placeholder="What should builders expect to find?"
                            value={resourceTitle}
                            onChange={e => setResourceTitle(e.target.value)}
                        />
                    </>
                )}
            </div>

            {error && (
                <div className="comment-error" role="alert">
                    <strong>{error.title}</strong>
                    <p>{error.message}</p>
                    {error.authorizationAddress && (
                        <div className="comment-recovery">
                            <ol>
                                <li>
                                    Open the{" "}
                                    <a href={BULLETIN_AUTHORIZATION_URL} target="_blank" rel="noreferrer">
                                        Bulletin Chain Console
                                    </a>.
                                </li>
                                <li>Select <strong>Products Devnet</strong>, then open <strong>Faucet</strong>.</li>
                                <li>
                                    Authorise this SS58 account:{" "}
                                    <code>{error.authorizationAddress}</code>
                                </li>
                                <li>Return here and press Post again.</li>
                            </ol>
                        </div>
                    )}
                </div>
            )}

            <div className="comment-form-footer">
                <span className="comment-form-note">
                    {indexStatus.shared
                        ? "Public Bulletin bytes + shared Devnet index"
                        : "Public Bulletin bytes + local index preview"}
                </span>
                <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={submit}
                    disabled={!text.trim() || posting}
                >
                    {posting ? "Storing on Bulletin…" : "Post contribution"}
                </button>
            </div>
        </div>
    );
}
