import type { ReactNode } from "react";

export type Track = "fast" | "deep" | "both";

export type AiTipType = "understand" | "explore" | "build" | "debug";

export interface AiTip {
    type: AiTipType;
    title: string;
    rationale: string;
    prompt: string;
}

export interface Resource {
    title: string;
    url: string;
    type: "docs" | "spec" | "article" | "repo" | "video";
    description?: string;
}

export interface CodeExample {
    snippet: string;
    filename?: string;
    language?: string;
}

export interface LabStep {
    where: string;
    action: ReactNode;
    expected?: ReactNode;
}

export interface LabDemo {
    id: "rps-game";
    label: string;
    purpose: ReactNode;
    observe: ReactNode[];
}

export interface Lab {
    title: string;
    purpose: ReactNode;
    file?: string;
    prerequisites?: ReactNode[];
    steps: LabStep[];
    checkpoint: string;
    demo?: LabDemo;
}

export interface Lesson {
    id: string;
    title: string;
    duration: string;
    track: Track;
    kind: "orient" | "build" | "explain" | "launch";
    objective: string;
    concept: ReactNode;
    deepDive?: ReactNode;
    diagram?: ReactNode;
    code?: CodeExample;
    lab?: Lab;
    aiTips?: AiTip[];
    resources?: Resource[];
}

export interface TutorialModule {
    id: string;
    number: string;
    title: string;
    icon: string;
    kicker: string;
    outcome: string;
    accent: string;
    principle: ReactNode;
    lessons: Lesson[];
}

export interface EpistemonData {
    traitSeed: number;
    generation: number;
}

export interface TutorialProgress {
    track: "fast" | "deep";
    completedLessons: string[];
    lastLesson: string;
    startedAt: number;
    epistemon?: EpistemonData;
}

// Community types
export type CommentType = "question" | "tip" | "resource" | "correction" | "experience";
export type CommunityIndexSource = "shared-contract" | "local-recovery";
export type ModerationStatus = "visible" | "hidden" | "reported";

export interface CommentContent {
    schemaVersion?: 1;
    lessonId: string;
    author?: string;
    text: string;
    type: CommentType;
    resources?: Array<{ title: string; url: string }>;
    timestamp: number;
    visibility?: "public";
}

export interface CommentEntry {
    index: number;
    author: string;
    cid: string;
    type: CommentType;
    timestamp: number;
    upvotes: number;
    source?: CommunityIndexSource;
    moderationStatus?: ModerationStatus;
    content?: CommentContent;
}
