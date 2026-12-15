import { readFileSync } from "node:fs";
import { Keypair, type PublicKey, VersionedTransaction } from "@solana/web3.js";
import { UnsafeTransactionError } from "./errors";

/** The Hedge Vault program published at hedgin.xyz/idl/hedge_vault.json. */
export const HEDGE_VAULT_PROGRAM_ID = "r2ahBQ6gbPCJ9FxBymYcXuwXi8NmenRry7SE7QR7FAt";

/** Phoenix Perpetuals, called directly only by its own onboarding transaction. */
export const PHOENIX_PROGRAM_ID = "EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih";

const COMPUTE_BUDGET_PROGRAM = "ComputeBudget111111111111111111111111111111";
const SET_COMPUTE_UNIT_LIMIT = 2;
const SET_COMPUTE_UNIT_PRICE = 3;
/** The most compute units a transaction can request; assumed when a priced transaction sets no limit. */
const MAX_COMPUTE_UNIT_LIMIT = 1_400_000n;

/**
 * Pump.fun AMM `init_user_volume_accumulator`, which the app adds before a Jupiter route through
 * Pump AMM when the swap authority has none: the manager pays its rent. Pump AMM's other
 * instructions can spend the signer's own SOL, so only this one is allowed.
 */
const PUMP_AMM_PROGRAM = "pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA";
const PUMP_AMM_INIT_USER_VOLUME_ACCUMULATOR = Buffer.from([94, 6, 202, 115, 255, 96, 232, 183]);

/**
 * Associated Token Account `CreateIdempotent` (byte `1`). Capped per transaction so a compromised
 * builder cannot drain manager SOL via unbounded rent-paying ATA creations.
 */
const ATA_PROGRAM = "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";
const ATA_CREATE_IDEMPOTENT = 1;
export const MAX_ATA_CREATIONS_PER_TX = 8;

/**
 * Meteora DLMM top-level setup instructions: `initialize_bin_array` (8-byte discriminator + i64 index)
 * and `initialize_bin_array_bitmap_extension` (no args). Liquidity and swap instructions only run via
 * CPI inside the Hedge Vault program; allowing arbitrary DLMM instructions would let a builder spend
 * manager funds directly.
 */
const DLMM_PROGRAM = "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo";
const DLMM_INITIALIZE_BIN_ARRAY = Buffer.from([35, 86, 19, 185, 78, 212, 75, 211]);
const DLMM_INITIALIZE_BIN_ARRAY_LEN = 16;
const DLMM_INITIALIZE_BIN_ARRAY_BITMAP_EXTENSION = Buffer.from([47, 157, 226, 180, 12, 240, 33, 71]);

/**
 * Jupiter `set_token_ledger` (no args), used in zap-out before a token-ledger route CPI. Allowing
 * arbitrary Jupiter instructions (such as `route`) would let a builder swap manager funds directly.
 */
const JUPITER_PROGRAM = "JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4";
const JUPITER_SET_TOKEN_LEDGER = Buffer.from([228, 85, 185, 112, 78, 79, 77, 2]);

/**
 * The app's automatic-fee budget: 0.001 SOL per transaction. It prices from Helius's estimate but
 * never lets price × compute unit limit exceed this, so a builder transaction always fits.
 */
export const DEFAULT_MAX_PRIORITY_FEE_LAMPORTS = 1_000_000n;

/** The app's ultra ceiling on the price per compute unit, for callers that also cap the price itself. */
export const DEFAULT_MAX_COMPUTE_UNIT_PRICE_MICROLAMPORTS = 500_000n;

/**
 * Anything that can sign as the vault manager: a local keypair, a hardware wallet, or a
 * KMS-backed signer. It must add its signature and keep signatures the builder already added.
 */
export interface TransactionSigner {
  publicKey: PublicKey;
  signTransaction(tx: VersionedTransaction): Promise<VersionedTransaction>;
}

export function keypairSigner(keypair: Keypair): TransactionSigner {
  return {
    publicKey: keypair.publicKey,
    signTransaction: async (tx) => {
      tx.sign([keypair]);
      return tx;
    },
  };
}

/** Reads a Solana CLI keypair file (JSON array of 64 bytes). Errors never include the file contents. */
export function keypairFromFile(path: string): Keypair {
  let bytes: unknown;
  try {
    bytes = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    throw new Error(`Cannot read a JSON keypair file at ${path}`);
  }
  if (!Array.isArray(bytes) || bytes.length !== 64 || !bytes.every((b) => Number.isInteger(b) && b >= 0 && b <= 255)) {
    throw new Error("Keypair file is not a 64-byte Solana keypair array");
  }
  return Keypair.fromSecretKey(Uint8Array.from(bytes as number[]));
}

export interface SigningPolicy {
  manager: PublicKey;
  programId: string;
  /** Refuse when the priority fee, price × compute unit limit rounded up to lamports, exceeds this. */
  maxPriorityFeeLamports: bigint;
  /** Also refuse a price per compute unit above this; unset means only the total is capped. */
  maxComputeUnitPriceMicroLamports?: bigint;
}

function decodeForSigner(base64: string, manager: PublicKey): VersionedTransaction {
  let tx: VersionedTransaction;
  try {
    tx = VersionedTransaction.deserialize(Buffer.from(base64, "base64"));
  } catch {
    throw new UnsafeTransactionError("Not a serialized Solana transaction");
  }
  if (tx.version !== 0) throw new UnsafeTransactionError("Expected a v0 transaction");
  const payer = tx.message.staticAccountKeys[0];
  if (!payer?.equals(manager)) {
    throw new UnsafeTransactionError(`Fee payer ${payer?.toBase58() ?? "missing"} is not the signer's key`);
  }
  return tx;
}

export function checkPrograms(tx: VersionedTransaction, allowed: (program: string, data: Uint8Array) => boolean, policy: SigningPolicy): void {
  const { staticAccountKeys, compiledInstructions } = tx.message;
  let limit: bigint | undefined;
  let price: bigint | undefined;
  for (const instruction of compiledInstructions) {
    // v0 requires invoked programs to be static keys; an index past them would be malformed.
    const program = staticAccountKeys[instruction.programIdIndex]?.toBase58();
    if (!program || !allowed(program, instruction.data)) throw new UnsafeTransactionError(`Unexpected program ${program ?? "outside static keys"}`);
    if (program !== COMPUTE_BUDGET_PROGRAM) continue;
    if (instruction.data.length === 0) {
      throw new UnsafeTransactionError("Malformed ComputeBudget instruction");
    }
    if (instruction.data[0] === SET_COMPUTE_UNIT_LIMIT) {
      if (instruction.data.length < 5) {
        throw new UnsafeTransactionError("Malformed ComputeBudget SetComputeUnitLimit instruction");
      }
      limit = BigInt(Buffer.from(instruction.data).readUInt32LE(1));
    }
    if (instruction.data[0] === SET_COMPUTE_UNIT_PRICE) {
      if (instruction.data.length < 9) {
        throw new UnsafeTransactionError("Malformed ComputeBudget SetComputeUnitPrice instruction");
      }
      price = Buffer.from(instruction.data).readBigUInt64LE(1);
    }
  }
  if (price === undefined) return;
  if (policy.maxComputeUnitPriceMicroLamports !== undefined && price > policy.maxComputeUnitPriceMicroLamports) {
    throw new UnsafeTransactionError(`Priority fee ${price} microLamports/CU is above the cap`);
  }
  // The runtime charges price × limit microLamports, rounded up. A missing limit is read at the maximum so it cannot hide a fee.
  const lamports = (price * (limit ?? MAX_COMPUTE_UNIT_LIMIT) + 999_999n) / 1_000_000n;
  if (lamports > policy.maxPriorityFeeLamports) {
    throw new UnsafeTransactionError(`Priority fee ${lamports} lamports is above the ${policy.maxPriorityFeeLamports} lamport cap`);
  }
}

/** Decodes a builder transaction and checks it against the policy before anything signs it. */
export function inspectTransaction(base64: string, policy: SigningPolicy): VersionedTransaction {
  const tx = decodeForSigner(base64, policy.manager);
  const { staticAccountKeys, header } = tx.message;
  for (let index = 1; index < header.numRequiredSignatures; index++) {
    if (tx.signatures[index]?.every((byte) => byte === 0) !== false) {
      throw new UnsafeTransactionError(`Transaction also needs a signature from ${staticAccountKeys[index]?.toBase58() ?? "an unknown key"}`);
    }
  }
  let ataCreations = 0;
  const allowed = (program: string, data: Uint8Array) => {
    if (program === policy.programId || program === COMPUTE_BUDGET_PROGRAM) return true;
    if (program === ATA_PROGRAM) {
      if (data.length !== 1 || data[0] !== ATA_CREATE_IDEMPOTENT) return false;
      ataCreations++;
      if (ataCreations > MAX_ATA_CREATIONS_PER_TX) {
        throw new UnsafeTransactionError(`Transaction creates more than ${MAX_ATA_CREATIONS_PER_TX} associated token accounts`);
      }
      return true;
    }
    if (program === JUPITER_PROGRAM) {
      return Buffer.from(data).equals(JUPITER_SET_TOKEN_LEDGER);
    }
    if (program === DLMM_PROGRAM) {
      return (
        (data.length === DLMM_INITIALIZE_BIN_ARRAY_LEN && Buffer.from(data.subarray(0, 8)).equals(DLMM_INITIALIZE_BIN_ARRAY)) ||
        Buffer.from(data).equals(DLMM_INITIALIZE_BIN_ARRAY_BITMAP_EXTENSION)
      );
    }
    if (program === PUMP_AMM_PROGRAM) {
      return Buffer.from(data).equals(PUMP_AMM_INIT_USER_VOLUME_ACCUMULATOR);
    }
    return false;
  };
  checkPrograms(tx, allowed, policy);
  return tx;
}

/**
 * The Phoenix onboarding policy, used only by `onboardPhoenix`. Phoenix's onboarder signs after
 * the manager, so other signatures may still be missing. In exchange every top-level instruction
 * must be the Phoenix program; ComputeBudget is refused too, so no priority fee can be set at all.
 */
export function inspectPhoenixOnboardTransaction(base64: string, policy: SigningPolicy): VersionedTransaction {
  const tx = decodeForSigner(base64, policy.manager);
  if (tx.message.compiledInstructions.length === 0) throw new UnsafeTransactionError("Onboarding transaction has no instructions");
  checkPrograms(tx, (program) => program === PHOENIX_PROGRAM_ID, policy);
  return tx;
}
