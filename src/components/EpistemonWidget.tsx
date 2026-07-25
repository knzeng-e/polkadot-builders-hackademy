import EpistemonSVG from "./EpistemonSVG.tsx";
import {
    createEpistemonData,
    deriveTraits,
    calcStage,
    STAGE_NAMES,
    nextStageAt,
} from "../tutorial/epistemon.ts";
import type { EpistemonData } from "../tutorial/types.ts";

export default function EpistemonWidget({
    data,
    proofCount,
    coreProofCount,
    onClick,
}: {
    data: EpistemonData | undefined;
    proofCount: number;
    coreProofCount: number;
    onClick?: () => void;
}) {
    const etymon = data ?? createEpistemonData("guest-etymon", 0);
    const traits = deriveTraits(etymon.traitSeed);
    const stage = calcStage(coreProofCount);
    const nextAt = nextStageAt(stage);
    const toNext = nextAt !== null ? Math.max(0, nextAt - coreProofCount) : 0;

    return (
        <button
            className={`epistemon-widget epistemon-widget--stage-${stage}`}
            onClick={onClick}
            title="Open your Etymon and Builder Proofs"
            aria-label={`Open your Etymon. ${proofCount} Builder Power. ${STAGE_NAMES[stage]}.`}
        >
            <span className="epistemon-widget-avatar" aria-hidden="true">
                <EpistemonSVG traits={traits} stage={stage} size={52} />
            </span>
            <div className="epistemon-widget-info">
                <span className="epistemon-widget-name">
                    Your Etymon
                    <span className="epistemon-widget-power">⚡ {proofCount}</span>
                </span>
                <span className="epistemon-widget-stage">{STAGE_NAMES[stage]}</span>
                {toNext > 0 && (
                    <span className="epistemon-widget-next">
                        {toNext} Core Builder Proof{toNext === 1 ? "" : "s"} until the next evolution
                    </span>
                )}
                {nextAt === null && (
                    <span className="epistemon-widget-next">Core evolution complete</span>
                )}
            </div>
        </button>
    );
}
