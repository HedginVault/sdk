import { z } from "zod";
import { type ActionRequest, toBuildRequest } from "./actions";
import { ApiError } from "./errors";
import { type ExecuteOptions, type Outcome, executeBuild, executePhoenixOnboard } from "./executor";
import {
  BuildResponseSchema,
  type BuiltStep,
  type DlmmPro,
  DlmmProSchema,
  ErrorBodySchema,
  type Holdings,
  HoldingsSchema,
  type NavHistoryPoint,
  NavHistoryPointSchema,
  type PhoenixManager,
  PhoenixManagerSchema,
  type PoolInfo,
  PoolInfoSchema,
  type PoolSearchPage,
  PoolSearchSchema,
  type ProPool,
  ProPoolSchema,
  type ProStrategy,
  ProStrategySchema,
  type Quote,
  QuoteSchema,
  type RequestQueue,
  RequestQueueSchema,
  type SendResult,
  SendResponseSchema,
  StatusResponseSchema,
  type Strategy,
  type StrategyHistoryItem,
  StrategyHistoryItemSchema,
  StrategyListSchema,
  type TokenDetail,
  TokenDetailSchema,
  type TransactionStatus,
  type VaultDetail,
  VaultDetailSchema,
  type VaultSummary,
  VaultsResponseSchema,
  vaultData,
} from "./schemas";
import { DEFAULT_MAX_PRIORITY_FEE_LAMPORTS, HEDGE_VAULT_PROGRAM_ID, type TransactionSigner } from "./signer";
import { SDK_VERSION, isNewerVersion } from "./version";

const READ_TIMEOUT_MS = 10_000;
// Builders simulate on chain and can call Jupiter, so they get more time.
const WRITE_TIMEOUT_MS = 30_000;
const SWAP_CAPABLE = new Set<string>(["jupiter/swap", "jupiter/sweep", "dlmm/open", "dlmm/remove", "dlmm/zap-out", "dlmm/zap-out/swap"]);

export interface HedgeClientOptions {
  /** `hv1_<id>_<secret>` from the Hedgin admin dashboard. */
  apiKey: string;
  /** Site origin; the docs' base URL (`…/api/external/v1`) also works. Defaults to https://hedgin.xyz. */
  baseUrl?: string;
  /** Override only for a non-production deployment of the program. */
  programId?: string;
  /** Refuse transactions whose priority fee exceeds this; defaults to the app's 0.001 SOL budget. */
  maxPriorityFeeLamports?: bigint;
  /** Also refuse a price per compute unit above this; unset by default. */
  maxComputeUnitPriceMicroLamports?: bigint;
  /** Refuse a Jupiter quote above this price impact on every swap-capable action; the API defaults to 1000 and caps at 2000. */
  maxPriceImpactBps?: number;
  fetch?: typeof fetch;
}

export interface QuoteRequest {
  vault: string;
  inputMint: string;
  outputMint: string;
  amount: string;
  slippageBps: number;
}

export interface HedgeClient {
  listVaults(): Promise<VaultSummary[]>;
  /** On-chain vault state: fees, limits, pending requests, pause flags. */
  getVault(vault: string): Promise<VaultDetail>;
  getHoldings(vault: string): Promise<Holdings>;
  getStrategies(vault: string): Promise<Strategy[]>;
  /** Posted NAVs, oldest first; the API defaults to the latest 200. */
  getNavHistory(vault: string, limit?: number): Promise<NavHistoryPoint[]>;
  /** Queued deposits and withdrawals awaiting a NAV epoch. */
  getRequests(vault: string): Promise<RequestQueue>;
  /** Closed strategies with their per-mint cash flows, newest first. */
  getStrategyHistory(vault: string): Promise<StrategyHistoryItem[]>;
  /** Phoenix onboarding status, markets, open orders, and margin. */
  getPhoenix(vault: string): Promise<PhoenixManager>;
  getQuote(request: QuoteRequest): Promise<Quote>;
  searchPools(vault: string, query: string, page?: number): Promise<PoolSearchPage>;
  /** Any mint's symbol, decimals, and verification, e.g. for a pasted contract address. */
  getToken(vault: string, mint: string): Promise<TokenDetail>;
  /** One pool with its active bin, for choosing a `dlmm/open` range. */
  getPool(vault: string, lbPair: string): Promise<PoolInfo>;
  /** Every DLMM Pro pool with its tick grid, liquidity, fees and state, for choosing a `dlmm-pro/open` pool and ticks. */
  listProPools(vault: string): Promise<ProPool[]>;
  /** The shared DLMM Pro shape library, newest first. Pass an entry's `levels` as a `dlmm-pro/open` or limit order `shape`. */
  listProStrategies(vault: string): Promise<ProStrategy[]>;
  /** The vault's DLMM Pro positions and limit orders, valued from chain. */
  getDlmmPro(vault: string): Promise<DlmmPro>;
  /**
   * Builds, inspects, signs, sends, and confirms one action, following batches and `next`
   * continuations. Never rebuilds after an ambiguous send.
   */
  execute(request: ActionRequest, signer: TransactionSigner, options?: ExecuteOptions): Promise<Outcome>;
  /**
   * Registers the vault's Phoenix trader after `phoenix/initialize`. Phoenix co-signs on submit,
   * so this signs only a Phoenix-only transaction paid by the signer. Never resubmits.
   */
  onboardPhoenix(vault: string, signer: TransactionSigner, options?: ExecuteOptions): Promise<Outcome>;
  /** Low-level steps `execute` is made of. Prefer `execute`. */
  build(action: string, body: Record<string, unknown>): Promise<BuiltStep[]>;
  send(signedTransactionBase64: string, ticket: string): Promise<SendResult>;
  status(receipt: string): Promise<TransactionStatus>;
}

export function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, "").replace(/\/api\/external\/v1$/, "");
}

export function createHedgeClient(options: HedgeClientOptions): HedgeClient {
  const fetchImpl = options.fetch ?? fetch;
  const baseUrl = normalizeBaseUrl(options.baseUrl ?? "https://hedgin.xyz");
  const programId = options.programId ?? HEDGE_VAULT_PROGRAM_ID;
  const maxPriorityFeeLamports = options.maxPriorityFeeLamports ?? DEFAULT_MAX_PRIORITY_FEE_LAMPORTS;
  let warnedLatest = false;

  function noticeLatest(response: Response): void {
    const latest = response.headers.get("x-hedge-sdk-latest");
    if (warnedLatest || latest === null || !isNewerVersion(latest, SDK_VERSION)) return;
    warnedLatest = true;
    console.warn(`@hedginxyz/sdk ${SDK_VERSION} is out of date; ${latest.trim()} is available. Run: yarn upgrade @hedginxyz/sdk@latest`);
  }

  async function call<T>(path: string, schema: z.ZodType<T, z.ZodTypeDef, unknown>, requestBody?: Record<string, unknown>): Promise<T> {
    const response = await fetchImpl(`${baseUrl}/api/external/v1${path}`, {
      method: requestBody === undefined ? "GET" : "POST",
      headers: {
        Authorization: `Bearer ${options.apiKey}`,
        "User-Agent": `hedginxyz-sdk/${SDK_VERSION}`,
        ...(requestBody === undefined ? {} : { "Content-Type": "application/json" }),
      },
      ...(requestBody === undefined ? {} : { body: JSON.stringify(requestBody) }),
      signal: AbortSignal.timeout(requestBody === undefined ? READ_TIMEOUT_MS : WRITE_TIMEOUT_MS),
    });
    noticeLatest(response);
    const body: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      const error = ErrorBodySchema.safeParse(body);
      throw error.success
        ? new ApiError(response.status, error.data.error.code, error.data.error.message)
        : new ApiError(response.status, "unexpected_response", `HTTP ${response.status}`);
    }
    const parsed = schema.safeParse(body);
    if (!parsed.success) throw new ApiError(response.status, "contract_mismatch", `Unexpected response shape for ${path.split("?")[0]}`);
    return parsed.data;
  }

  const vaultPath = (vault: string, leaf?: string) => `/vaults/${encodeURIComponent(vault)}${leaf === undefined ? "" : `/${leaf}`}`;
  const policy = (signer: TransactionSigner) => ({
    manager: signer.publicKey,
    programId,
    maxPriorityFeeLamports,
    maxComputeUnitPriceMicroLamports: options.maxComputeUnitPriceMicroLamports,
  });

  const client: HedgeClient = {
    listVaults: async () => (await call("/vaults", VaultsResponseSchema)).vaults,
    getVault: async (vault) => (await call(vaultPath(vault), vaultData(VaultDetailSchema))).data,
    getNavHistory: async (vault, limit) =>
      (await call(vaultPath(vault, limit === undefined ? "nav" : `nav?${new URLSearchParams({ limit: String(limit) })}`), vaultData(z.array(NavHistoryPointSchema)))).data,
    getRequests: async (vault) => (await call(vaultPath(vault, "requests"), vaultData(RequestQueueSchema))).data,
    getStrategyHistory: async (vault) => (await call(vaultPath(vault, "strategy-history"), vaultData(z.array(StrategyHistoryItemSchema)))).data,
    getPhoenix: async (vault) => (await call(vaultPath(vault, "phoenix"), vaultData(PhoenixManagerSchema))).data,
    getHoldings: async (vault) => (await call(vaultPath(vault, "holdings"), vaultData(HoldingsSchema))).data,
    getStrategies: async (vault) => (await call(vaultPath(vault, "strategies"), vaultData(StrategyListSchema))).data,
    getQuote: async (request) => {
      const query = new URLSearchParams({
        vault: request.vault,
        inputMint: request.inputMint,
        outputMint: request.outputMint,
        amount: request.amount,
        slippageBps: String(request.slippageBps),
      });
      return (await call(`/jupiter/quote?${query}`, vaultData(QuoteSchema))).data;
    },
    searchPools: async (vault, query, page = 1) =>
      (await call(`/dlmm/pools?${new URLSearchParams({ vault, query, page: String(page) })}`, vaultData(PoolSearchSchema))).data,
    getToken: async (vault, mint) =>
      (await call(`/tokens/${encodeURIComponent(mint)}?${new URLSearchParams({ vault })}`, vaultData(TokenDetailSchema))).data,
    getPool: async (vault, lbPair) =>
      (await call(`/dlmm/pools/${encodeURIComponent(lbPair)}?${new URLSearchParams({ vault })}`, vaultData(PoolInfoSchema))).data,
    listProPools: async (vault) => (await call(`/dlmm-pro/pools?${new URLSearchParams({ vault })}`, vaultData(z.array(ProPoolSchema)))).data,
    listProStrategies: async (vault) =>
      (await call(`/dlmm-pro/strategies?${new URLSearchParams({ vault })}`, vaultData(z.array(ProStrategySchema)))).data,
    getDlmmPro: async (vault) => (await call(vaultPath(vault, "dlmm-pro"), vaultData(DlmmProSchema))).data,
    build: async (action, body) => {
      const withImpact =
        SWAP_CAPABLE.has(action) && options.maxPriceImpactBps !== undefined && (body as { maxPriceImpactBps?: unknown }).maxPriceImpactBps === undefined
          ? { ...body, maxPriceImpactBps: options.maxPriceImpactBps }
          : body;
      const { result } = await call(`/transactions/${action}`, BuildResponseSchema, withImpact);
      return Array.isArray(result) ? result : [result];
    },
    send: (transaction, ticket) => call("/transactions/send", SendResponseSchema, { transaction, ticket }),
    status: (receipt) => call(`/transactions/status?${new URLSearchParams({ receipt })}`, StatusResponseSchema),
    execute: (request, signer, executeOptions) => executeBuild(toBuildRequest(request), client, signer, policy(signer), executeOptions),
    onboardPhoenix: (vault, signer, executeOptions) => {
      const submit = (transaction: string, ticket: string) => call("/transactions/phoenix/onboard/submit", SendResponseSchema, { transaction, ticket });
      return executePhoenixOnboard(vault, { ...client, send: submit }, signer, policy(signer), executeOptions);
    },
  };
  return client;
}
