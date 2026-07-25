import { useState, useEffect, useSyncExternalStore } from "react";
import {
    SignerManager,
    HostProvider,
    DevProvider,
    type SignerState,
} from "@parity/product-sdk/wallet";
import type { CloudStorageClient } from "@parity/product-sdk/cloud-storage";
import type { Move, RoundResult, PlayerData, GameData } from "./types.ts";

// ---------------------------------------------------------------------------
// Signer Manager (Host API)
// ---------------------------------------------------------------------------

const PRODUCT_ID = "polkadot-builders-hackademy42.dot";

export const signerManager = new SignerManager({
    dappName: "product-builders-hackademy",
    createProvider: (type) =>
        type === "host"
            ? new HostProvider({
                productAccount: { dotNsIdentifier: PRODUCT_ID, derivationIndex: 0 },
            })
            : new DevProvider(),
});

export function useSignerState(): SignerState {
    return useSyncExternalStore(
        (cb) => signerManager.subscribe(cb),
        () => signerManager.getState(),
    );
}

// ---------------------------------------------------------------------------
// Game helpers
// ---------------------------------------------------------------------------

export const short = (addr: string) => addr.slice(0, 6) + "…" + addr.slice(-4);

export function determineWinner(player: Move, opponent: Move): RoundResult {
    if (player === opponent) return "draw";
    if (
        (player === "rock" && opponent === "scissors") ||
        (player === "paper" && opponent === "rock") ||
        (player === "scissors" && opponent === "paper")
    ) {
        return "win";
    }
    return "loss";
}

export function pointsForResult(result: RoundResult): number {
    if (result === "win") return 2;
    if (result === "loss") return -1;
    return 0;
}

const MOVES: Move[] = ["rock", "paper", "scissors"];

export function randomMove(): Move {
    return MOVES[Math.floor(Math.random() * 3)];
}

// ---------------------------------------------------------------------------
// Bulletin Chain persistence
// ---------------------------------------------------------------------------

const CID_KEY = (addr: string) => `rps-game-cid:${addr}`;
const MAX_SMALL_CONTENT_BYTES = 2 * 1024 * 1024;

export const BULLETIN_AUTHORIZATION_URL =
    "https://paritytech.github.io/polkadot-bulletin-chain/";

export class BulletinAuthorizationRequiredError extends Error {
    readonly address: string;

    constructor(address: string, message = "This account needs a Bulletin storage authorisation.") {
        super(message);
        this.name = "BulletinAuthorizationRequiredError";
        this.address = address;
    }
}

let _storageClient: CloudStorageClient | null = null;
let _storageClientPromise: Promise<CloudStorageClient> | null = null;

export async function getStorageClient(): Promise<CloudStorageClient> {
    if (_storageClient) return _storageClient;

    if (!_storageClientPromise) {
        _storageClientPromise = import("@parity/product-sdk/cloud-storage").then(
            ({ CloudStorageClient, createLazySigner }) => CloudStorageClient.create({
                environment: "devnet",
                signer: createLazySigner(() => signerManager.getSigner()),
            }),
        );
    }

    try {
        _storageClient = await _storageClientPromise;
        return _storageClient;
    } catch (error) {
        _storageClientPromise = null;
        throw error;
    }
}

export async function uploadSmallContentToBulletin(bytes: Uint8Array): Promise<string> {
    if (bytes.byteLength > MAX_SMALL_CONTENT_BYTES) {
        throw new Error("This contribution is too large for the Community storage flow.");
    }

    const account = signerManager.getState().selectedAccount;
    if (!account) {
        throw new Error("Select a Product account before posting to Community.");
    }

    const client = await getStorageClient();
    const authorization = await client.checkAuthorization(account.address);
    if (!authorization.ok) {
        throw new Error(
            `Could not verify Bulletin storage authorisation: ${authorization.error.message}`,
        );
    }

    const requiredBytes = BigInt(bytes.byteLength);
    if (
        !authorization.value.authorized ||
        authorization.value.remainingTransactions < 1 ||
        authorization.value.remainingBytes < requiredBytes
    ) {
        throw new BulletinAuthorizationRequiredError(account.address);
    }

    const result = await client.store(bytes).send();
    if (!result.cid) {
        throw new Error("Bulletin accepted the upload but returned no content identifier.");
    }

    return result.cid.toString();
}

export async function loadPlayerData(address: string): Promise<PlayerData> {
    try {
        const cid = localStorage.getItem(CID_KEY(address));
        if (cid) {
            const client = await getStorageClient();
            const fetched = await client.fetchBytes(cid);
            if (!fetched.ok) throw fetched.error;
            return JSON.parse(new TextDecoder().decode(fetched.value));
        }
    } catch { /* fall through */ }
    return {
        player: address,
        totalGames: 0, wins: 0, losses: 0, draws: 0, points: 0,
        games: [],
    };
}

export async function savePlayerData(data: PlayerData): Promise<void> {
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    const client = await getStorageClient();
    const result = await client.store(bytes).send();
    if (!result.cid) throw new Error("upload returned no CID");
    localStorage.setItem(CID_KEY(data.player), result.cid.toString());
}

export async function appendGame(address: string, game: Omit<GameData, "id">): Promise<PlayerData> {
    const data = await loadPlayerData(address);
    const fullGame: GameData = { ...game, id: data.games.length + 1 };
    data.games.push(fullGame);
    data.totalGames++;
    if (game.result === "win") data.wins++;
    else if (game.result === "loss") data.losses++;
    else data.draws++;
    data.points += game.pointsChange;
    await savePlayerData(data);
    return data;
}
