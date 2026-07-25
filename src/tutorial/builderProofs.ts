export type BuilderProofDefinition = {
    lessonId: string;
    title: string;
    skill: string;
    mindset: string;
    path: "core" | "hero";
};

/**
 * Labs are the only course actions that create Builder Power.
 *
 * Keep this list aligned with curriculum lab lesson IDs. Concept lessons can be
 * marked understood, but they never evolve an Epistemon without observable proof.
 */
export const BUILDER_PROOFS: readonly BuilderProofDefinition[] = [
    {
        lessonId: "product-mental-model",
        title: "Product promise",
        skill: "Define one person, outcome and minimum useful record.",
        mindset: "Human agency before technology.",
        path: "core",
    },
    {
        lessonId: "start-in-host",
        title: "Honest boot state",
        skill: "Boot a Product with honest ready and recovery states.",
        mindset: "Truthful interfaces over simulated success.",
        path: "core",
    },
    {
        lessonId: "connect-account",
        title: "Explicit account consent",
        skill: "Connect an account and request authority at the moment of value.",
        mindset: "Minimum necessary power.",
        path: "core",
    },
    {
        lessonId: "typed-chain-query",
        title: "Verified network read",
        skill: "Read typed chain state and expose freshness and failure.",
        mindset: "Truth over trust.",
        path: "core",
    },
    {
        lessonId: "store-build-log",
        title: "Human Key persistence",
        skill: "Store, reload and verify a Human Key manifest by CID.",
        mindset: "Portable evidence over platform dependence.",
        path: "core",
    },
    {
        lessonId: "publish-dot",
        title: "Owned .dot release",
        skill: "Align domain owner, resolver CID and live Product bytes.",
        mindset: "The right to continue.",
        path: "core",
    },
    {
        lessonId: "deploy-contract",
        title: "Care Circle rule",
        skill: "Publish and independently resolve one minimal attestation invariant.",
        mindset: "Public rules with limited authority.",
        path: "core",
    },
    {
        lessonId: "contract-from-product",
        title: "Attestation read and write",
        skill: "Separate public attestation reads from explicit signed verifier writes.",
        mindset: "Care legitimacy must be verifiable without exposing medical details.",
        path: "hero",
    },
    {
        lessonId: "hero-launch",
        title: "Human-tested launch",
        skill: "Verify the complete journey with a fresh person and release evidence.",
        mindset: "Products for humans and humanity.",
        path: "core",
    },
    {
        lessonId: "presence-statement-store",
        title: "Opt-in presence signal",
        skill: "Publish expiring Care Circle presence through Statement Store.",
        mindset: "Social features must start with consent.",
        path: "hero",
    },
    {
        lessonId: "help-request-stream",
        title: "Attested care request",
        skill: "Publish a minimal care request and attach a clinician legitimacy attestation.",
        mindset: "Trust can increase without turning medical life into public data.",
        path: "hero",
    },
    {
        lessonId: "chat-call-boundary",
        title: "Private care conversation",
        skill: "Separate public care signals, private chat, optional calls and text fallback.",
        mindset: "Live collaboration requires explicit consent and graceful degradation.",
        path: "hero",
    },
    {
        lessonId: "cash-tip-flow",
        title: "Consentful CASH support",
        skill: "Explain recipient, amount, reason and non-reputation before support approval.",
        mindset: "Money can thank people, but it must not buy trust.",
        path: "hero",
    },
] as const;

export const CORE_BUILDER_PROOF_TOTAL = BUILDER_PROOFS.filter(
    proof => proof.path === "core",
).length;

export function findBuilderProof(lessonId: string): BuilderProofDefinition | undefined {
    return BUILDER_PROOFS.find(proof => proof.lessonId === lessonId);
}

export function isBuilderProofLesson(lessonId: string): boolean {
    return Boolean(findBuilderProof(lessonId));
}

export function countBuilderProofs(completedLessons: readonly string[]): number {
    const completed = new Set(completedLessons);
    return BUILDER_PROOFS.filter(proof => completed.has(proof.lessonId)).length;
}

export function countCoreBuilderProofs(completedLessons: readonly string[]): number {
    const completed = new Set(completedLessons);
    return BUILDER_PROOFS.filter(
        proof => proof.path === "core" && completed.has(proof.lessonId),
    ).length;
}

export function builderProofsForTrack(track: "fast" | "deep"): readonly BuilderProofDefinition[] {
    return track === "deep"
        ? BUILDER_PROOFS
        : BUILDER_PROOFS.filter(proof => proof.path === "core");
}
