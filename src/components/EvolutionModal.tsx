import { useEffect, useRef } from "react";
import EpistemonSVG from "./EpistemonSVG.tsx";
import { deriveTraits, calcStage, STAGE_NAMES } from "../tutorial/epistemon.ts";
import { CORE_BUILDER_PROOF_TOTAL } from "../tutorial/builderProofs.ts";
import type { EpistemonStage } from "../tutorial/epistemon.ts";
import type { EpistemonData } from "../tutorial/types.ts";

type EvolutionModalProps = {
    data: EpistemonData;
    previousCount: number;
    newCount: number;
    onClose: () => void;
};

function ConfettiPiece({ i }: { i: number }) {
    const colours = ["#ff6b35", "#fbbf24", "#22c55e", "#0984e3", "#6c5ce7", "#fd79a8", "#a29bfe", "#55efc4"];
    const colour = colours[i % colours.length];
    const left = `${(i * 13 + 7) % 100}%`;
    const delay = `${(i * 0.12).toFixed(2)}s`;
    const size = 6 + (i % 4) * 3;
    return (
        <div
            className="confetti-piece"
            style={{
                left,
                background: colour,
                width: size,
                height: size,
                borderRadius: i % 3 === 0 ? "50%" : "2px",
                animationDelay: delay,
            }}
        />
    );
}

export default function EvolutionModal({ data, previousCount, newCount, onClose }: EvolutionModalProps) {
    const traits = deriveTraits(data.traitSeed);
    const prevStage = calcStage(previousCount) as EpistemonStage;
    const newStage = calcStage(newCount) as EpistemonStage;

    const overlayRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const previousFocus = document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
        overlayRef.current?.focus();
        return () => previousFocus?.focus();
    }, []);

    return (
        <div
            className="evolution-overlay"
            ref={overlayRef}
            tabIndex={-1}
            onKeyDown={e => e.key === "Escape" && onClose()}
            onClick={e => e.target === overlayRef.current && onClose()}
        >
            <div className="confetti-container" aria-hidden="true">
                {Array.from({ length: 22 }, (_, i) => <ConfettiPiece key={i} i={i} />)}
            </div>

            <div
                className="evolution-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="epistemon-evolution-title"
                aria-describedby="epistemon-evolution-description"
            >
                <div className="evolution-power-burst" aria-hidden="true">+1</div>
                <div className="evolution-modal-header">
                    <div className="evolution-kicker">Builder Proof verified · +1 Builder Power</div>
                    <div className="evolution-modal-title" id="epistemon-evolution-title">
                        Epistemon evolution unlocked
                    </div>
                    <div className="evolution-modal-subtitle">
                        Your demonstrated practice changed your knowledge companion
                    </div>
                </div>

                <div className="evolution-modal-stages">
                    <div className="evolution-stage evolution-stage--before">
                        <EpistemonSVG traits={traits} stage={prevStage} size={90} />
                        <span className="evolution-stage-label">{STAGE_NAMES[prevStage]}</span>
                    </div>

                    <div className="evolution-arrow">→</div>

                    <div className="evolution-stage evolution-stage--after evolution-stage--mutating">
                        <EpistemonSVG traits={traits} stage={newStage} size={120} />
                        <span className="evolution-stage-label evolution-stage-label--new">
                            {STAGE_NAMES[newStage]}
                        </span>
                    </div>
                </div>

                <div className="evolution-power-meter" aria-label={`${newCount} of ${CORE_BUILDER_PROOF_TOTAL} Core Builder Proofs`}>
                    <span>Core Builder Proofs</span>
                    <strong>{newCount}</strong>
                    <span>/ {CORE_BUILDER_PROOF_TOTAL}</span>
                </div>

                <div className="evolution-modal-desc" id="epistemon-evolution-description">
                    {newStage === 1 && "You turned intention into your first observable result. Your Epistemon has awakened."}
                    {newStage === 2 && "You can now map user intent, honest interfaces and explicit consent to working behaviour."}
                    {newStage === 3 && "You are producing evidence across network and content boundaries, not merely trusting a success message."}
                    {newStage === 4 && "You completed the Core Builder Proof set: a human-tested Product, owned release and minimal shared rule."}
                </div>

                <p className="evolution-rule">
                    Only a verified lab Builder Proof adds Builder Power. Concept lessons strengthen
                    judgement, but never evolve your Epistemon by themselves.
                </p>

                <button className="btn btn-primary" onClick={onClose}>
                    Continue the journey
                </button>
            </div>
        </div>
    );
}
