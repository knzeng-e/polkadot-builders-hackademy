import type { ReactNode } from "react";
import type { LabDemo, LabStep } from "../tutorial/types.ts";
import type { BuilderProofDefinition } from "../tutorial/builderProofs.ts";

export default function LabCard({
    title,
    purpose,
    file,
    prerequisites,
    steps,
    checkpoint,
    completed,
    onComplete,
    onOpenDemo,
    demo,
    proof,
}: {
    title: string;
    purpose: ReactNode;
    file?: string;
    prerequisites?: ReactNode[];
    steps: LabStep[];
    checkpoint: string;
    completed: boolean;
    onComplete: () => void;
    onOpenDemo?: () => void;
    demo?: LabDemo;
    proof?: BuilderProofDefinition;
}) {
    return (
        <div className={`lab-card ${completed ? "lab-card--done" : ""}`}>
            <div className="lab-card-header">
                <span className="lab-card-label">Lab</span>
                <span className="lab-card-title">{title}</span>
                {file && <span className="lab-card-file">{file}</span>}
            </div>

            <div className="lab-purpose">
                <span>Why you are doing this</span>
                <p>{purpose}</p>
            </div>

            {prerequisites && prerequisites.length > 0 && (
                <div className="lab-prerequisites">
                    <strong>Before you start</strong>
                    <ul>
                        {prerequisites.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </div>
            )}

            <ol className="lab-steps">
                {steps.map((step, index) => (
                    <li key={index} className="lab-step">
                        <span className="lab-step-where">{step.where}</span>
                        <div className="lab-step-action">{step.action}</div>
                        {step.expected && (
                            <div className="lab-step-expected">
                                <strong>Expected:</strong> {step.expected}
                            </div>
                        )}
                    </li>
                ))}
            </ol>

            {demo && onOpenDemo && (
                <aside className="lab-sample-note">
                    <div>
                        <span>Systems sample · not the capstone</span>
                        <strong>Why Rock Paper Scissors is here</strong>
                        <p>{demo.purpose}</p>
                    </div>
                    <ul>
                        {demo.observe.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </aside>
            )}

            <div className="lab-checkpoint">
                <div className="lab-checkpoint-heading">
                    <span className="lab-checkpoint-label">Builder Proof verified · +1 Builder Power</span>
                    {proof && <strong>{proof.title}</strong>}
                </div>
                <span className="lab-checkpoint-copy">{checkpoint}</span>
                <small>
                    Collect this Builder Proof only when you can point to the UI, command output,
                    URL, CID, address or contract state that demonstrates the result. It strengthens your
                    Epistemon because it proves practice, not because you reached the bottom of the page.
                </small>
                {proof && (
                    <span className="lab-checkpoint-mindset">
                        <b>Builder mindset:</b> {proof.mindset}
                    </span>
                )}
            </div>

            <div className="lab-actions">
                {demo && onOpenDemo && (
                    <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenDemo}>
                        {demo.label}
                    </button>
                )}
                {!completed ? (
                    <button type="button" className="btn btn-primary btn-sm" onClick={onComplete}>
                        Verify and collect · +1 Builder Power
                    </button>
                ) : (
                    <span className="lab-done-badge">✓ Builder Proof collected · +1 Builder Power</span>
                )}
            </div>
        </div>
    );
}
