export type LearningSound = "checkpoint" | "evolution";

const SOUND_PREFERENCE_KEY = "hackademy:learning-sounds";
let audioContext: AudioContext | null = null;

export function getLearningSoundsEnabled(): boolean {
    try {
        return localStorage.getItem(SOUND_PREFERENCE_KEY) !== "off";
    } catch {
        return true;
    }
}

export function setLearningSoundsEnabled(enabled: boolean): void {
    try {
        localStorage.setItem(SOUND_PREFERENCE_KEY, enabled ? "on" : "off");
    } catch {
        // Sound preference is helpful, never required for learning.
    }
}

function getAudioContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioContextConstructor = window.AudioContext
        ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextConstructor) return null;
    audioContext ??= new AudioContextConstructor();
    return audioContext;
}

export function playLearningSound(kind: LearningSound): void {
    const context = getAudioContext();
    if (!context) return;

    const notes = kind === "evolution"
        ? [392, 523.25, 659.25, 783.99]
        : [523.25, 659.25];
    const start = context.currentTime + 0.015;

    void context.resume().then(() => {
        notes.forEach((frequency, index) => {
            const oscillator = context.createOscillator();
            const gain = context.createGain();
            const noteStart = start + index * (kind === "evolution" ? 0.09 : 0.075);
            const noteLength = kind === "evolution" ? 0.2 : 0.13;

            oscillator.type = kind === "evolution" ? "sine" : "triangle";
            oscillator.frequency.setValueAtTime(frequency, noteStart);
            gain.gain.setValueAtTime(0.0001, noteStart);
            gain.gain.exponentialRampToValueAtTime(0.035, noteStart + 0.018);
            gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + noteLength);

            oscillator.connect(gain);
            gain.connect(context.destination);
            oscillator.start(noteStart);
            oscillator.stop(noteStart + noteLength + 0.02);
        });
    }).catch(() => {
        // Browsers may decline audio; visual feedback remains the source of truth.
    });
}
