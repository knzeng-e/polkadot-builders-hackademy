import type React from "react";
import { flatLessons, modules } from "../tutorial/curriculum.tsx";
import {
    builderProofsForTrack,
    CORE_BUILDER_PROOF_TOTAL,
} from "../tutorial/builderProofs.ts";

const STACK = [
    { label: "Host", detail: "accounts · permissions · signing", tone: "host" },
    { label: "Product SDK", detail: "typed APIs · one product surface", tone: "sdk" },
    { label: "Asset Hub", detail: "contracts · assets · .dot", tone: "asset" },
    { label: "People", detail: "identity · personhood · aliases", tone: "people" },
    { label: "Bulletin", detail: "bundles · persistent bytes", tone: "bulletin" },
] as const;

const LEARNING_LOOP = [
    { number: "01", title: "Observe", body: "See the full user and network flow before touching code." },
    { number: "02", title: "Build", body: "Add one capability to the same continuous capstone Product." },
    { number: "03", title: "Verify", body: "Prove the result with a reload, a second account or an on-chain read." },
    { number: "04", title: "Reflect", body: "Use a focused AI prompt to inspect trade-offs and failure modes." },
] as const;

const BUILDER_COVENANT = [
    {
        number: "01",
        title: "Human agency first",
        body: "Use decentralisation to increase a person’s freedom, privacy or ability to leave, not to decorate a feature list.",
    },
    {
        number: "02",
        title: "Truth over trust",
        body: "Turn important claims into evidence another person can verify. Name every remaining trust assumption.",
    },
    {
        number: "03",
        title: "Minimum necessary power",
        body: "Collect less, request consent at the moment of value, and never retain control the Product does not need.",
    },
    {
        number: "04",
        title: "Right to continue",
        body: "Keep rules inspectable, source moddable and user-held assets recoverable so the Product can outlive its original team.",
    },
] as const;

const HUMANITY_CARE_COMMONS_ARTIFACTS = [
    {
        number: "01",
        title: "Human Key",
        body: "A portable, consent-scoped public manifest for alias, owner account and evidence CIDs.",
    },
    {
        number: "02",
        title: "Care Circle",
        body: "A solidarity space where a request can be published as a hash and attested without medical disclosure.",
    },
    {
        number: "03",
        title: "CASH support",
        body: "A host-approved Devnet transfer that can support a request, without buying reputation or priority.",
    },
] as const;

const SUMMIT_PLAYLIST_ID = "PLxVihxZC42nGa4LGhIGKNzn1ZZJMuv7Fg";

const SUMMIT_FEATURE_VIDEO = {
    label: "Start here",
    videoId: "f2vQe04_cS8",
    title: "Alex Bird and Anton Khvorov: Web3 Summit apps built on Polkadot.",
    body: "This is the closest Summit talk to the Hackademy mission: products, host capabilities, Product SDK and the move from blockchain plumbing to builder-ready experiences.",
    href: "https://www.youtube.com/watch?v=f2vQe04_cS8&list=PLxVihxZC42nGa4LGhIGKNzn1ZZJMuv7Fg",
} as const;

const SUMMIT_VIDEO_HIGHLIGHTS = [
    {
        label: "Product infrastructure",
        title: "Apps built on Polkadot",
        body: "Alex Bird and Anton Khvorov show the direction behind Product SDK, host capabilities and apps that feel like products first.",
        href: "https://www.youtube.com/watch?v=f2vQe04_cS8&list=PLxVihxZC42nGa4LGhIGKNzn1ZZJMuv7Fg",
    },
    {
        label: "Builder mindset",
        title: "Human Web3 and agency",
        body: "Use the Summit talks to connect each LAB with the deeper product question: does this give people more control, privacy and freedom to leave?",
        href: `https://www.youtube.com/playlist?list=${SUMMIT_PLAYLIST_ID}`,
    },
    {
        label: "Culture and systems",
        title: "Privacy, identity and convivial tools",
        body: "Watch the broader playlist as reference material for why the Hackademy treats identity, payments, messaging and storage as human-centric capabilities.",
        href: `https://www.youtube.com/playlist?list=${SUMMIT_PLAYLIST_ID}`,
    },
] as const;

function youtubeThumbnail(videoId: string) {
    return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export default function Landing({
    onStart,
    onResume,
    lastLesson,
}: {
    onStart: (track: "fast" | "deep") => void;
    onResume?: () => void;
    lastLesson?: string;
}) {
    const coreLessonCount = flatLessons("fast").length;
    const heroLessonCount = flatLessons("deep").length;
    const heroProofCount = builderProofsForTrack("deep").length;

    return (
        <div className="academy">
            <section className="academy-hero" aria-labelledby="academy-title">
                <div className="academy-hero-copy">
                    <div className="academy-status">
                        <span className="academy-status-dot" aria-hidden="true" />
                        Public developer preview
                        <span className="academy-status-separator">·</span>
                        Products Devnet
                    </div>

                    <p className="academy-overline">Product Builders Hackademy</p>
                    <h1 id="academy-title" className="academy-title">
                        From zero to a live
                        <span> Polkadot Product.</span>
                    </h1>
                    <p className="academy-lede">
                        Build <strong>Humanity Care Commons</strong>: shared Web3 infrastructure
                        that lets people carry their identity, coordinate trusted care and mobilise
                        solidarity across borders without surrendering their story to a platform.
                    </p>

                    <dl className="academy-product-brief" aria-label="Humanity Care Commons product definition">
                        <div>
                            <dt>Mission</dt>
                            <dd>
                                Humanity is larger than nationality. Care and solidarity should follow a
                                person across borders, with dignity, privacy and agency intact.
                            </dd>
                        </div>
                        <div>
                            <dt>Web3 architecture</dt>
                            <dd>
                                Build a user-owned Human Key, privacy-preserving Care Request hashes,
                                clinician attestations without medical disclosure, peer coordination
                                and consent-based Devnet CASH support.
                            </dd>
                        </div>
                    </dl>

                    <p className="academy-learning-note">
                        Verified labs earn Builder Proofs, add Builder Power and evolve your Epistemon.
                    </p>

                    <div className="academy-actions">
                        <button
                            className="academy-button academy-button--primary"
                            onClick={() => onStart("fast")}
                        >
                            Start the Core Build
                            <span aria-hidden="true">↗</span>
                        </button>
                        <button
                            className="academy-button academy-button--secondary"
                            onClick={() => onStart("deep")}
                        >
                            Take the Hero Path
                        </button>
                    </div>

                    {onResume && lastLesson && (
                        <button className="academy-resume" onClick={onResume}>
                            <span aria-hidden="true">↳</span>
                            Continue from your last checkpoint
                        </button>
                    )}

                    <dl className="academy-hero-facts">
                        <div>
                            <dt>Core Build</dt>
                            <dd>~2.5 hours · {CORE_BUILDER_PROOF_TOTAL} Builder Proofs · {coreLessonCount} lessons</dd>
                        </div>
                        <div>
                            <dt>Hero Path</dt>
                            <dd>~5.5 hours · {heroProofCount} Builder Proofs · {heroLessonCount} lessons</dd>
                        </div>
                        <div>
                            <dt>Finish line</dt>
                            <dd>Final core Epistemon evolution + a verified Humanity Care Commons .dot Product</dd>
                        </div>
                    </dl>
                </div>

                <div
                    className="academy-hero-visual"
                    role="img"
                    aria-label="Humanity Care Commons capstone connected to a host account, a Bulletin content identifier and a Care Circle rule"
                >
                    <div className="academy-visual-grid" aria-hidden="true" />
                    <div className="academy-product-card">
                        <span className="academy-product-kicker">Your capstone</span>
                        <strong>Humanity Care Commons</strong>
                        <p>A portable Human Key, privacy-preserving care flow and trusted community support on the Devnet.</p>
                        <div className="academy-product-url">
                            <span className="academy-url-dot" />
                            humanity-care.dot
                        </div>
                    </div>
                    <div className="academy-signal academy-signal--one">
                        <span>01</span> Host account
                    </div>
                    <div className="academy-signal academy-signal--two">
                        <span>02</span> Human Key CID
                    </div>
                    <div className="academy-signal academy-signal--three">
                        <span>03</span> Care Circle rule
                    </div>
                    <div className="academy-visual-caption">
                        The capstone gains one verifiable capability in each phase.
                    </div>
                </div>
            </section>

            <section className="academy-proof" aria-label="Course qualities">
                <div>
                    <strong>Source-checked</strong>
                    <span>Official Devnet docs + Parity repositories</span>
                </div>
                <div>
                    <strong>Outcome-led</strong>
                    <span>Every phase ends with evidence, not “it compiled”</span>
                </div>
                <div>
                    <strong>AI-guided</strong>
                    <span>Prompts teach reasoning, debugging and trade-offs</span>
                </div>
            </section>

            <section className="academy-covenant" aria-labelledby="covenant-title">
                <div className="academy-covenant-intro">
                    <p className="academy-section-index">00 / BUILDER COVENANT</p>
                    <h2 id="covenant-title">Build technology for humans, not humans for technology.</h2>
                    <p>
                        The Hackademy trains builders as thinkers who can turn technical power into
                        positive human agency. Web3 values are product requirements. At every phase, ask:
                    </p>
                    <ul className="academy-covenant-questions">
                        <li>Who controls the data?</li>
                        <li>Who can change the rules?</li>
                        <li>What can another person verify?</li>
                        <li>Can someone leave without losing what is theirs?</li>
                    </ul>
                    <a href="https://polkadot.com/philosophy" target="_blank" rel="noreferrer">
                        Read Polkadot’s human-centric philosophy ↗
                    </a>
                </div>
                <ol className="academy-covenant-grid">
                    {BUILDER_COVENANT.map(item => (
                        <li key={item.number}>
                            <span>{item.number}</span>
                            <strong>{item.title}</strong>
                            <p>{item.body}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="academy-section academy-loop" aria-labelledby="capstone-title">
                <div className="academy-section-heading">
                    <div>
                        <p className="academy-section-index">01 / CAPSTONE PRODUCT</p>
                        <h2 id="capstone-title">Build Humanity Care Commons piece by piece.</h2>
                    </div>
                    <p>
                        The curriculum keeps one product thread from the first account connection to the
                        final Care Circle flow: turn human dignity, portable identity and mutual aid into
                        verifiable infrastructure.
                    </p>
                </div>

                <div className="academy-loop-grid">
                    {HUMANITY_CARE_COMMONS_ARTIFACTS.map(item => (
                        <article key={item.number} className="academy-loop-card">
                            <span>{item.number}</span>
                            <h3>{item.title}</h3>
                            <p>{item.body}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="academy-section academy-journey" aria-labelledby="journey-title">
                <div className="academy-section-heading">
                    <div>
                        <p className="academy-section-index">02 / THE JOURNEY</p>
                        <h2 id="journey-title">Build one Product across nine phases.</h2>
                    </div>
                    <p>
                        Each phase connects a human mission to a concrete Humanity Care Commons
                        capability, so builders learn to reason about power as carefully as code.
                    </p>
                </div>

                <ol className="academy-phases">
                    {modules.map((module, index) => (
                        <li
                            key={module.id}
                            className="academy-phase"
                            style={{ "--phase-accent": module.accent } as React.CSSProperties}
                        >
                            <div className="academy-phase-top">
                                <span className="academy-phase-number">{module.number}</span>
                                <span className="academy-phase-icon" aria-hidden="true">{module.icon}</span>
                            </div>
                            <p className="academy-phase-kicker">{module.kicker}</p>
                            <h3>{module.title}</h3>
                            <p>{module.outcome}</p>
                            <span className="academy-phase-progress">
                                {index === 0 ? "Start here" : `After phase ${String(index - 1).padStart(2, "0")}`}
                            </span>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="academy-section academy-stack" aria-labelledby="stack-title">
                <div className="academy-section-heading academy-section-heading--light">
                    <div>
                        <p className="academy-section-index">03 / THE STACK</p>
                        <h2 id="stack-title">Learn the platform as a product system.</h2>
                    </div>
                    <p>
                        Each service appears when Humanity Care Commons needs it.
                    </p>
                </div>

                <div className="academy-stack-grid">
                    {STACK.map((item, index) => (
                        <div key={item.label} className={`academy-stack-card academy-stack-card--${item.tone}`}>
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            <strong>{item.label}</strong>
                            <p>{item.detail}</p>
                        </div>
                    ))}
                </div>

                <div className="academy-stack-note">
                    <span>Network invariant</span>
                    Every CLI command targets <code>devnet</code> explicitly. Every deployed address is
                    resolved from the environment and never pasted from another network.
                </div>
            </section>

            <section className="academy-section academy-loop" aria-labelledby="loop-title">
                <div className="academy-section-heading">
                    <div>
                        <p className="academy-section-index">04 / THE METHOD</p>
                        <h2 id="loop-title">Build, verify and reflect.</h2>
                    </div>
                    <p>
                        Every chapter pairs a human mission with a technical outcome, then turns both
                        into observable Builder Proof.
                    </p>
                </div>

                <div className="academy-loop-grid">
                    {LEARNING_LOOP.map(item => (
                        <article key={item.number} className="academy-loop-card">
                            <span>{item.number}</span>
                            <h3>{item.title}</h3>
                            <p>{item.body}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="academy-section academy-summit" aria-labelledby="summit-title">
                <div className="academy-section-heading">
                    <div>
                        <p className="academy-section-index">05 / HACKER SPACE CINEMA</p>
                        <h2 id="summit-title">Watch the ideas behind the Devnet.</h2>
                    </div>
                    <p>
                        Web3 Summit 2026 is useful learning material for the Hackademy. These talks
                        explain why the Products Devnet exists: make decentralised capabilities feel
                        natural enough for real product builders.
                    </p>
                </div>

                <div className="academy-summit-layout">
                    <article className="academy-summit-feature">
                        <a
                            className="academy-video-frame academy-video-link academy-video-link--large"
                            href={SUMMIT_FEATURE_VIDEO.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Watch ${SUMMIT_FEATURE_VIDEO.title} on YouTube`}
                        >
                            <img
                                src={youtubeThumbnail(SUMMIT_FEATURE_VIDEO.videoId)}
                                alt=""
                                loading="lazy"
                                referrerPolicy="no-referrer"
                            />
                            <span className="academy-video-play" aria-hidden="true">▶</span>
                            <span className="academy-video-platform">Watch on YouTube</span>
                        </a>
                        <div className="academy-summit-feature-copy">
                            <span>{SUMMIT_FEATURE_VIDEO.label}</span>
                            <h3>{SUMMIT_FEATURE_VIDEO.title}</h3>
                            <p>{SUMMIT_FEATURE_VIDEO.body}</p>
                            <a
                                href={SUMMIT_FEATURE_VIDEO.href}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Open on YouTube ↗
                            </a>
                        </div>
                    </article>

                    <aside className="academy-summit-playlist" aria-label="Web3 Summit 2026 playlist">
                        <div className="academy-playlist-card">
                            <span>Full playlist</span>
                            <strong>Web3 Summit 2026</strong>
                            <p>
                                Open the playlist directly on YouTube for reliable playback in host
                                environments that block or strip embedded-player referrers.
                            </p>
                        </div>
                        <a
                            href={`https://www.youtube.com/playlist?list=${SUMMIT_PLAYLIST_ID}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Browse the full Web3 Summit 2026 playlist ↗
                        </a>
                    </aside>
                </div>

                <div className="academy-summit-highlights" aria-label="Suggested watching path">
                    {SUMMIT_VIDEO_HIGHLIGHTS.map(item => (
                        <article key={item.title} className="academy-summit-card">
                            <span>{item.label}</span>
                            <h3>{item.title}</h3>
                            <p>{item.body}</p>
                            <a href={item.href} target="_blank" rel="noreferrer">
                                Watch ↗
                            </a>
                        </article>
                    ))}
                </div>
            </section>

            <section className="academy-paths" aria-labelledby="paths-title">
                <div className="academy-paths-copy">
                    <p className="academy-section-index">06 / CHOOSE YOUR DEPTH</p>
                    <h2 id="paths-title">Choose your learning depth.</h2>
                    <p>
                        Start with the Core Build and switch to the Hero Path at any time. Progress is
                        saved against the selected Product account.
                    </p>
                </div>

                <article className="academy-path-card academy-path-card--core">
                    <span className="academy-path-label">Recommended first pass</span>
                    <strong>Core Build</strong>
                    <span className="academy-path-meta">
                        ~2.5 hours · {CORE_BUILDER_PROOF_TOTAL} Builder Proofs
                    </span>
                    <ul>
                        <li>One working capability per phase</li>
                        <li>Copyable commands and recovery steps</li>
                        <li>Evidence-based launch checklist</li>
                    </ul>
                    <button className="academy-path-cta" type="button" onClick={() => onStart("fast")}>
                        Begin Core Build ↗
                    </button>
                </article>

                <article className="academy-path-card academy-path-card--hero">
                    <span className="academy-path-label">Architecture + trade-offs</span>
                    <strong>Hero Path</strong>
                    <span className="academy-path-meta">
                        ~5.5 hours · {heroProofCount} Builder Proofs · {heroLessonCount} lessons
                    </span>
                    <ul>
                        <li>Privacy, trust and state-placement decisions</li>
                        <li>Contract integration and failure semantics</li>
                        <li>Care requests, CASH and messaging horizons</li>
                    </ul>
                    <button className="academy-path-cta" type="button" onClick={() => onStart("deep")}>
                        Take the Hero Path ↗
                    </button>
                </article>
            </section>

            <footer className="academy-footer">
                <div>
                    <span className="academy-footer-mark" aria-hidden="true">P</span>
                    <div>
                        <strong>Build products for people.</strong>
                        <p>Polkadot Products Devnet · public developer preview</p>
                    </div>
                </div>
                <nav aria-label="Official learning sources">
                    <a href="https://docs.polkadotcommunity.foundation/" target="_blank" rel="noreferrer">
                        Official docs ↗
                    </a>
                    <a href="https://github.com/paritytech/product-sdk" target="_blank" rel="noreferrer">
                        Product SDK ↗
                    </a>
                    <a href="https://docs.polkadot.com/reference/polkadot-hub/" target="_blank" rel="noreferrer">
                        Polkadot Hub ↗
                    </a>
                </nav>
            </footer>
        </div>
    );
}
