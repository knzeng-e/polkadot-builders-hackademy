import { useState } from "react";
import type { AiTip, AiTipType } from "../tutorial/types.ts";

const TYPE_META: Record<AiTipType, { label: string; color: string; icon: string }> = {
    understand: { label: "Understand", color: "ai-tip--understand", icon: "💡" },
    explore:    { label: "Explore",    color: "ai-tip--explore",    icon: "🔭" },
    build:      { label: "Build",      color: "ai-tip--build",      icon: "🔨" },
    debug:      { label: "Debug",      color: "ai-tip--debug",      icon: "🐛" },
};

function TipBlock({ tip }: { tip: AiTip }) {
    const [copied, setCopied] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const meta = TYPE_META[tip.type];

    const copy = () => {
        navigator.clipboard.writeText(tip.prompt).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className={`ai-tip ${meta.color}`}>
            <button
                className="ai-tip-header"
                onClick={() => setExpanded(e => !e)}
                aria-expanded={expanded}
            >
                <span className="ai-tip-meta">
                    <span className="ai-tip-icon" aria-hidden="true">{meta.icon}</span>
                    <span className={`ai-tip-badge ai-tip-badge--${tip.type}`}>{meta.label}</span>
                    <span className="ai-tip-title">{tip.title}</span>
                </span>
                <span className="ai-tip-toggle" aria-hidden="true">{expanded ? "▲" : "▼"}</span>
            </button>

            {expanded && (
                <div className="ai-tip-body">
                    <p className="ai-tip-rationale">{tip.rationale}</p>
                    <div className="ai-tip-prompt-wrap">
                        <div className="ai-tip-prompt-label">Copy this prompt →</div>
                        <pre className="ai-tip-prompt"><code>{tip.prompt}</code></pre>
                        <button className="ai-tip-copy-btn" onClick={copy}>
                            {copied ? "Copied!" : "Copy prompt"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function AiTipsCard({ tips }: { tips: AiTip[] }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="ai-tips-card">
            <button
                className="ai-tips-header"
                onClick={() => setOpen(o => !o)}
                aria-expanded={open}
            >
                <span className="ai-tips-header-left">
                    <span className="ai-tips-robot" aria-hidden="true">AI</span>
                    <span>
                        <span className="ai-tips-title">AI learning coach</span>
                        <span className="ai-tips-subtitle">
                            Use focused prompts to reason, review and debug before generating code.
                        </span>
                    </span>
                </span>
                <span className="ai-tips-toggle">{open ? "▲" : "▼"} {tips.length} {tips.length === 1 ? "prompt" : "prompts"}</span>
            </button>

            {open && (
                <div className="ai-tips-body">
                    <div className="ai-tips-philosophy">
                        <strong>Keep the decision yours.</strong> Ask the model to expose assumptions,
                        failure modes and trade-offs before it proposes an implementation.
                    </div>
                    <div className="ai-tips-list">
                        {tips.map((tip, i) => <TipBlock key={i} tip={tip} />)}
                    </div>
                </div>
            )}
        </div>
    );
}
