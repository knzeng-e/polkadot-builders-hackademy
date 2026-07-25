import EpistemonSVG from "../components/EpistemonSVG.tsx";
import {
    createEpistemonData,
    deriveTraits,
    calcStage,
    epistemonName,
    nextStageAt,
    PALETTE_NAMES,
    STAGE_NAMES,
} from "../tutorial/epistemon.ts";
import {
    builderProofsForTrack,
    countBuilderProofs,
    countCoreBuilderProofs,
    CORE_BUILDER_PROOF_TOTAL,
} from "../tutorial/builderProofs.ts";
import type { EpistemonData, TutorialProgress } from "../tutorial/types.ts";

function EpistemonCard({
    data,
    progress,
}: {
    data: EpistemonData;
    progress: TutorialProgress | null;
}) {
    const completedLessons = progress?.completedLessons ?? [];
    const track = progress?.track ?? "fast";
    const completed = new Set(completedLessons);
    const proofCount = countBuilderProofs(completedLessons);
    const corePower = countCoreBuilderProofs(completedLessons);
    const stage = calcStage(corePower);
    const nextAt = nextStageAt(stage);
    const toNext = nextAt === null ? 0 : Math.max(0, nextAt - corePower);
    const traits = deriveTraits(data.traitSeed);
    const proofDefinitions = builderProofsForTrack(track);
    const bonusPower = Math.max(0, proofCount - corePower);
    const progressPercent = Math.round((corePower / CORE_BUILDER_PROOF_TOTAL) * 100);

    return (
        <article className={`epistemon-card epistemon-card--current epistemon-card--stage-${stage}`}>
            <div className="epistemon-card-badge">Knowledge companion</div>

            <div className="epistemon-card-hero">
                <div className="epistemon-card-svg" aria-hidden="true">
                    <span className="epistemon-orbit" />
                    <EpistemonSVG traits={traits} stage={stage} size={176} />
                </div>

                <div className="epistemon-card-identity">
                    <p className="epistemon-eyebrow">Your evolving Epistemon</p>
                    <h2 className="epistemon-card-name">{epistemonName(data, proofCount)}</h2>
                    <p className="epistemon-card-stage">{STAGE_NAMES[stage]}</p>
                    <p className="epistemon-definition">
                        It does not grow because you clicked “next”. It evolves when a lab leaves
                        evidence of technical skill and human-centred judgement.
                    </p>

                    <div className="builder-power" aria-label={`${proofCount} Builder Power`}>
                        <span className="builder-power-icon" aria-hidden="true">⚡</span>
                        <div>
                            <span>Builder Power</span>
                            <strong>{proofCount}</strong>
                        </div>
                        {bonusPower > 0 && (
                            <span className="builder-power-bonus">Hero mastery: +{bonusPower}</span>
                        )}
                    </div>

                    <div className="epistemon-progress">
                        <div className="epistemon-progress-label">
                            <span>Core evolution path</span>
                            <strong>{corePower}/{CORE_BUILDER_PROOF_TOTAL}</strong>
                        </div>
                        <div
                            className="epistemon-progress-track"
                            role="progressbar"
                            aria-label="Core Epistemon evolution progress"
                            aria-valuemin={0}
                            aria-valuemax={CORE_BUILDER_PROOF_TOTAL}
                            aria-valuenow={corePower}
                        >
                            <span style={{ width: `${progressPercent}%` }} />
                        </div>
                    </div>

                    <p className="epistemon-next-mutation">
                        {nextAt === null
                            ? "All core evolutions unlocked. Hero Builder Proofs now deepen mastery."
                            : `${toNext} verified Builder Proof${toNext === 1 ? "" : "s"} until ${STAGE_NAMES[stage + 1]}.`}
                    </p>

                    <div className="epistemon-card-traits">
                        <span className="epistemon-trait">Visual affinity · {PALETTE_NAMES[traits.colorPalette]}</span>
                        <span className="epistemon-trait">Appearance generated from your selected account</span>
                    </div>
                </div>
            </div>

            <section className="builder-proof-ledger" aria-labelledby="builder-proof-title">
                <div className="builder-proof-ledger-header">
                    <div>
                        <p>Proofs that power evolution</p>
                        <h3 id="builder-proof-title">Builder Proofs</h3>
                    </div>
                    <span>{proofCount} collected</span>
                </div>
                <p className="builder-proof-explainer">
                    Each Builder Proof points to evidence you checked:
                </p>
                <ul className="builder-proof-evidence-types">
                    <li>UI state</li>
                    <li>Command output</li>
                    <li>CID or address</li>
                    <li>Contract state</li>
                    <li>Live URL</li>
                </ul>
                <p className="builder-proof-explainer">
                    Understanding matters. Demonstrated practice is what becomes Builder Power.
                </p>

                <ol className="proof-item-list">
                    {proofDefinitions.map((proof, index) => {
                        const isDone = completed.has(proof.lessonId);
                        return (
                            <li
                                key={proof.lessonId}
                                className={isDone ? "proof-item proof-item--done" : "proof-item"}
                            >
                                <span className="proof-item-status" aria-hidden="true">
                                    {isDone ? "✓" : String(index + 1).padStart(2, "0")}
                                </span>
                                <div className="proof-item-copy">
                                    <strong>{proof.title}</strong>
                                    <p>{proof.skill}</p>
                                    <small>{proof.mindset}</small>
                                </div>
                                <span className="proof-item-power">
                                    {isDone ? "+1 Builder Power" : "not yet"}
                                </span>
                            </li>
                        );
                    })}
                </ol>
            </section>
        </article>
    );
}

export default function Collection({
    progress,
    accountAddress,
}: {
    progress: TutorialProgress | null;
    accountAddress?: string;
}) {
    const data = progress?.epistemon
        ?? createEpistemonData(accountAddress ?? "guest-epistemon", 0);

    return (
        <div className="collection-page">
            <header className="collection-header">
                <p className="collection-kicker">Epistemon sanctuary · persistent learning state</p>
                <h1 className="collection-title">See how verified practice evolves your Epistemon.</h1>
                <p className="collection-subtitle">
                    Your Epistemon reflects your builder practice. Verified lab results become Builder
                    Proofs and increase Builder Power. Evolution stages express stronger technical
                    capability and a more human-centred Web3 mindset.
                </p>
            </header>

            <div className="collection-grid">
                <EpistemonCard data={data} progress={progress} />
            </div>

            <aside className="collection-contract-note">
                <strong>What this record represents</strong>
                <span>
                    This is a learning record anchored to your course progress, not an NFT, financial
                    asset or public credential. Its value is the evidence and judgement you can reproduce.
                </span>
            </aside>
        </div>
    );
}
