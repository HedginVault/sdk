import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  ComputeBudgetProgram,
  Keypair,
  PublicKey,
  SystemProgram,
  TransactionInstruction,
  TransactionMessage,
  VersionedTransaction,
} from "@solana/web3.js";
import { describe, expect, it } from "vitest";
import { UnsafeTransactionError } from "../src/errors";
import {
  DEFAULT_MAX_PRIORITY_FEE_LAMPORTS,
  MAX_ATA_CREATIONS_PER_TX,
  PHOENIX_PROGRAM_ID,
  inspectPhoenixOnboardTransaction,
  inspectTransaction,
  keypairFromFile,
  keypairSigner,
} from "../src/signer";

const PROGRAM_ID = "r2ahBQ6gbPCJ9FxBymYcXuwXi8NmenRry7SE7QR7FAt";
const manager = Keypair.generate();
const blockhash = new PublicKey(new Uint8Array(32).fill(7)).toBase58();
const vaultIx = (extraSigner?: PublicKey) =>
  new TransactionInstruction({
    programId: new PublicKey(PROGRAM_ID),
    keys: extraSigner ? [{ pubkey: extraSigner, isSigner: true, isWritable: true }] : [],
    data: Buffer.from([1]),
  });

function build(instructions: TransactionInstruction[], payer = manager.publicKey, preSign: Keypair[] = []): string {
  const message = new TransactionMessage({ payerKey: payer, recentBlockhash: blockhash, instructions }).compileToV0Message();
  const tx = new VersionedTransaction(message);
  if (preSign.length > 0) tx.sign(preSign);
  return Buffer.from(tx.serialize()).toString("base64");
}

const policy = { manager: manager.publicKey, programId: PROGRAM_ID, maxPriorityFeeLamports: DEFAULT_MAX_PRIORITY_FEE_LAMPORTS };
const sign = async (tx: VersionedTransaction) => Buffer.from((await keypairSigner(manager).signTransaction(tx)).serialize()).toString("base64");

describe("inspectTransaction", () => {
  it("accepts a builder-shaped transaction and signs it", async () => {
    const base64 = build([
      ComputeBudgetProgram.setComputeUnitLimit({ units: 400_000 }),
      ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 10_000 }),
      vaultIx(),
    ]);
    const tx = inspectTransaction(base64, policy);
    const signed = VersionedTransaction.deserialize(Buffer.from(await sign(tx), "base64"));
    expect(signed.signatures[0]?.some((b) => b !== 0)).toBe(true);
  });

  it("accepts a sweep: Jupiter swap and strategy close, both through the vault program", () => {
    const jupiter = new PublicKey("JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4");
    const swap = new TransactionInstruction({
      programId: new PublicKey(PROGRAM_ID),
      keys: [
        { pubkey: manager.publicKey, isSigner: true, isWritable: true },
        { pubkey: jupiter, isSigner: false, isWritable: false },
      ],
      data: Buffer.from([2]),
    });
    const close = new TransactionInstruction({
      programId: new PublicKey(PROGRAM_ID),
      keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
      data: Buffer.from([3]),
    });
    const base64 = build([ComputeBudgetProgram.setComputeUnitLimit({ units: 600_000 }), ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 10_000 }), swap, close]);
    expect(inspectTransaction(base64, policy).message.compiledInstructions).toHaveLength(4);
  });

  it("keeps a builder-added position signature when the manager signs", async () => {
    const position = Keypair.generate();
    const base64 = build([vaultIx(position.publicKey)], manager.publicKey);
    const tx = VersionedTransaction.deserialize(Buffer.from(base64, "base64"));
    tx.sign([position]);
    const presigned = Buffer.from(tx.serialize()).toString("base64");
    const signed = VersionedTransaction.deserialize(Buffer.from(await sign(inspectTransaction(presigned, policy)), "base64"));
    expect(signed.signatures.every((sig) => sig.some((b) => b !== 0))).toBe(true);
  });

  it("accepts the Pump.fun AMM volume accumulator a Jupiter route through Pump AMM needs first", () => {
    const pumpAmm = new PublicKey("pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA");
    const init = new TransactionInstruction({
      programId: pumpAmm,
      keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
      data: Buffer.from([94, 6, 202, 115, 255, 96, 232, 183]),
    });
    expect(inspectTransaction(build([init, vaultIx()]), policy).message.compiledInstructions).toHaveLength(2);
  });

  it("refuses any other Pump.fun AMM instruction, such as a buy paid from the manager wallet", () => {
    const buy = new TransactionInstruction({
      programId: new PublicKey("pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA"),
      keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
      data: Buffer.from([102, 6, 61, 18, 1, 218, 235, 234]),
    });
    expect(() => inspectTransaction(build([buy, vaultIx()]), policy)).toThrow("Unexpected program pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA");
  });

  it("refuses a transfer out of the manager wallet", () => {
    const base64 = build([SystemProgram.transfer({ fromPubkey: manager.publicKey, toPubkey: Keypair.generate().publicKey, lamports: 1 }), vaultIx()]);
    expect(() => inspectTransaction(base64, policy)).toThrow(/Unexpected program 11111111111111111111111111111111/);
  });

  it("refuses a transaction paid by another wallet", () => {
    expect(() => inspectTransaction(build([vaultIx()], Keypair.generate().publicKey), policy)).toThrow(/Fee payer .* is not the signer's key/);
  });

  it("refuses when another required signature is missing", () => {
    expect(() => inspectTransaction(build([vaultIx(Keypair.generate().publicKey)]), policy)).toThrow(/also needs a signature/);
  });

  it("accepts a high price on a small limit when the total fee is inside the budget", () => {
    // 102,853 × 400,000 / 1e6 = 41,142 lamports; the old per-CU cap refused this swap.
    const base64 = build([ComputeBudgetProgram.setComputeUnitLimit({ units: 400_000 }), ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 102_853 }), vaultIx()]);
    expect(inspectTransaction(base64, policy).message.compiledInstructions).toHaveLength(3);
  });

  it("accepts a priority fee exactly at the cap and refuses one lamport over", () => {
    const priced = (microLamports: number) => build([ComputeBudgetProgram.setComputeUnitLimit({ units: 1_000_000 }), ComputeBudgetProgram.setComputeUnitPrice({ microLamports }), vaultIx()]);
    expect(inspectTransaction(priced(1_000_000), policy).message.compiledInstructions).toHaveLength(3);
    expect(() => inspectTransaction(priced(1_000_001), policy)).toThrow("Priority fee 1000001 lamports is above the 1000000 lamport cap");
  });

  it("reads a missing compute unit limit as the 1.4M maximum", () => {
    // 714,286 × 1,400,000 / 1e6 rounds up to 1,000,001 lamports; a 400,000 limit would make it 285,715.
    const base64 = build([ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 714_286 }), vaultIx()]);
    expect(() => inspectTransaction(base64, policy)).toThrow("Priority fee 1000001 lamports is above the 1000000 lamport cap");
  });

  it("still refuses a price per compute unit above a cap the caller sets", () => {
    const base64 = build([ComputeBudgetProgram.setComputeUnitLimit({ units: 400_000 }), ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 102_853 }), vaultIx()]);
    expect(() => inspectTransaction(base64, { ...policy, maxComputeUnitPriceMicroLamports: 100_000n })).toThrow("Priority fee 102853 microLamports/CU is above the cap");
  });

  it("refuses bytes that are not a transaction", () => {
    expect(() => inspectTransaction("bm90IGEgdHg=", policy)).toThrow(/Not a serialized Solana transaction/);
  });

  it("accepts Jupiter setTokenLedger and refuses arbitrary Jupiter instructions such as route", () => {
    const jupiter = new PublicKey("JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4");
    const setTokenLedger = new TransactionInstruction({
      programId: jupiter,
      keys: [{ pubkey: manager.publicKey, isSigner: false, isWritable: true }],
      data: Buffer.from([228, 85, 185, 112, 78, 79, 77, 2]),
    });
    expect(inspectTransaction(build([setTokenLedger, vaultIx()]), policy).message.compiledInstructions).toHaveLength(2);

    // Jupiter `route` discriminator: sha256("global:route")[0..8] = [229, 23, 203, 151, 122, 227, 173, 42]
    const route = new TransactionInstruction({
      programId: jupiter,
      keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
      data: Buffer.from([229, 23, 203, 151, 122, 227, 173, 42, 0, 0, 0, 0]),
    });
    expect(() => inspectTransaction(build([route, vaultIx()]), policy)).toThrow(UnsafeTransactionError);
    expect(() => inspectTransaction(build([route, vaultIx()]), policy)).toThrow(`Unexpected program ${jupiter.toBase58()}`);

    // Extra trailing bytes on setTokenLedger are also rejected
    const trailing = new TransactionInstruction({
      programId: jupiter,
      keys: [],
      data: Buffer.from([228, 85, 185, 112, 78, 79, 77, 2, 0]),
    });
    expect(() => inspectTransaction(build([trailing, vaultIx()]), policy)).toThrow(UnsafeTransactionError);
  });

  it("accepts Meteora DLMM initializeBinArray and initializeBinArrayBitmapExtension, and refuses swap/addLiquidity", () => {
    const dlmm = new PublicKey("LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo");
    const initBinArrayData = Buffer.alloc(16);
    Buffer.from([35, 86, 19, 185, 78, 212, 75, 211]).copy(initBinArrayData, 0);
    initBinArrayData.writeBigInt64LE(42n, 8);
    const initBinArray = new TransactionInstruction({
      programId: dlmm,
      keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
      data: initBinArrayData,
    });
    const initBitmapExt = new TransactionInstruction({
      programId: dlmm,
      keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
      data: Buffer.from([47, 157, 226, 180, 12, 240, 33, 71]),
    });
    expect(inspectTransaction(build([initBinArray, initBitmapExt, vaultIx()]), policy).message.compiledInstructions).toHaveLength(3);

    // DLMM `swap` discriminator: sha256("global:swap")[0..8] = [248, 198, 158, 145, 225, 117, 135, 200]
    const swap = new TransactionInstruction({
      programId: dlmm,
      keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
      data: Buffer.from([248, 198, 158, 145, 225, 117, 135, 200, 1, 0, 0, 0]),
    });
    expect(() => inspectTransaction(build([swap, vaultIx()]), policy)).toThrow(UnsafeTransactionError);
    expect(() => inspectTransaction(build([swap, vaultIx()]), policy)).toThrow(`Unexpected program ${dlmm.toBase58()}`);

    // DLMM `add_liquidity` discriminator: sha256("global:add_liquidity")[0..8] = [181, 157, 89, 67, 143, 182, 52, 72]
    const addLiquidity = new TransactionInstruction({
      programId: dlmm,
      keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
      data: Buffer.from([181, 157, 89, 67, 143, 182, 52, 72, 0, 0, 0, 0]),
    });
    expect(() => inspectTransaction(build([addLiquidity, vaultIx()]), policy)).toThrow(UnsafeTransactionError);

    // Truncated initializeBinArray (missing 8-byte i64 index) is rejected
    const shortInitBinArray = new TransactionInstruction({
      programId: dlmm,
      keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
      data: Buffer.from([35, 86, 19, 185, 78, 212, 75, 211]),
    });
    expect(() => inspectTransaction(build([shortInitBinArray, vaultIx()]), policy)).toThrow(UnsafeTransactionError);
  });

  it("pins Associated Token Account instructions to CreateIdempotent and caps them per transaction", () => {
    const ata = new PublicKey("ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL");
    const createIdempotent = () =>
      new TransactionInstruction({
        programId: ata,
        keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
        data: Buffer.from([1]),
      });

    // Exactly at the cap passes
    const atCap = Array.from({ length: MAX_ATA_CREATIONS_PER_TX }, createIdempotent);
    expect(inspectTransaction(build([...atCap, vaultIx()]), policy).message.compiledInstructions).toHaveLength(MAX_ATA_CREATIONS_PER_TX + 1);

    // One over the cap is refused
    const overCap = Array.from({ length: MAX_ATA_CREATIONS_PER_TX + 1 }, createIdempotent);
    expect(() => inspectTransaction(build([...overCap, vaultIx()]), policy)).toThrow(UnsafeTransactionError);
    expect(() => inspectTransaction(build([...overCap, vaultIx()]), policy)).toThrow(`more than ${MAX_ATA_CREATIONS_PER_TX} associated token accounts`);

    // Non-idempotent Create (empty or [0]) and RecoverNested ([2]) are refused
    for (const data of [Buffer.alloc(0), Buffer.from([0]), Buffer.from([2]), Buffer.from([1, 0])]) {
      const ix = new TransactionInstruction({
        programId: ata,
        keys: [{ pubkey: manager.publicKey, isSigner: true, isWritable: true }],
        data,
      });
      expect(() => inspectTransaction(build([ix, vaultIx()]), policy)).toThrow(UnsafeTransactionError);
    }
  });

  it("throws UnsafeTransactionError (not RangeError) on malformed short ComputeBudget instructions", () => {
    const cb = ComputeBudgetProgram.programId;
    for (const data of [
      Buffer.alloc(0), // empty
      Buffer.from([2]), // SetComputeUnitLimit with no u32
      Buffer.from([2, 1, 2, 3]), // SetComputeUnitLimit with 3 bytes (< 5)
      Buffer.from([3]), // SetComputeUnitPrice with no u64
      Buffer.from([3, 1, 2, 3, 4]), // SetComputeUnitPrice with 4 bytes (< 9)
    ]) {
      const ix = new TransactionInstruction({ programId: cb, keys: [], data });
      expect(() => inspectTransaction(build([ix, vaultIx()]), policy)).toThrow(UnsafeTransactionError);
    }
  });
});

const onboarder = Keypair.generate().publicKey;
const phoenixIx = (signer?: PublicKey) =>
  new TransactionInstruction({
    programId: new PublicKey(PHOENIX_PROGRAM_ID),
    keys: signer ? [{ pubkey: signer, isSigner: true, isWritable: false }] : [],
    data: Buffer.from([2]),
  });

describe("normal path versus Phoenix onboarding", () => {
  it("normal inspection refuses a direct Phoenix call", () => {
    expect(() => inspectTransaction(build([phoenixIx()]), policy)).toThrow(`Unexpected program ${PHOENIX_PROGRAM_ID}`);
  });

  it("normal inspection refuses the onboarding shape for its missing co-signature", () => {
    expect(() => inspectTransaction(build([phoenixIx(onboarder)]), policy)).toThrow(`Transaction also needs a signature from ${onboarder.toBase58()}`);
  });

  it("onboarding inspection accepts a Phoenix-only transaction still missing Phoenix's signature", async () => {
    const tx = inspectPhoenixOnboardTransaction(build([phoenixIx(onboarder)]), policy);
    const signed = VersionedTransaction.deserialize(Buffer.from(await sign(tx), "base64"));
    expect(signed.signatures.map((sig) => sig.some((b) => b !== 0))).toEqual([true, false]);
  });

  it("onboarding inspection refuses any other top-level program, including ComputeBudget", () => {
    expect(() => inspectPhoenixOnboardTransaction(build([phoenixIx(onboarder), vaultIx()]), policy)).toThrow(`Unexpected program ${PROGRAM_ID}`);
    const priced = build([ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 1 }), phoenixIx(onboarder)]);
    expect(() => inspectPhoenixOnboardTransaction(priced, policy)).toThrow("Unexpected program ComputeBudget111111111111111111111111111111");
  });

  it("onboarding inspection refuses another fee payer", () => {
    const other = Keypair.generate().publicKey;
    expect(() => inspectPhoenixOnboardTransaction(build([phoenixIx(onboarder)], other), policy)).toThrow(`Fee payer ${other.toBase58()} is not the signer's key`);
  });
});

describe("keypairFromFile", () => {
  const dir = mkdtempSync(join(tmpdir(), "hv-bot-"));

  it("loads a Solana CLI keypair file", () => {
    const keypair = Keypair.generate();
    const path = join(dir, "ok.json");
    writeFileSync(path, JSON.stringify(Array.from(keypair.secretKey)));
    expect(keypairFromFile(path).publicKey.equals(keypair.publicKey)).toBe(true);
  });

  it("rejects malformed files without echoing their contents", () => {
    const path = join(dir, "bad.json");
    writeFileSync(path, JSON.stringify([1, 2, 3, "secret-ish"]));
    expect(() => keypairFromFile(path)).toThrow("Keypair file is not a 64-byte Solana keypair array");
    expect(() => keypairFromFile(join(dir, "missing.json"))).toThrow(/Cannot read/);
  });
});
