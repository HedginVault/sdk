import { z } from "zod";

/** Token amounts cross JSON as base-unit integer strings. */
export const BaseUnits = z.string().regex(/^\d+$/);
/** A signed base-unit integer string, e.g. a realized loss or negative margin equity. */
export const SignedBaseUnits = z.string().regex(/^-?\d+$/);
/** A u64 counter or id that crosses JSON as a string, such as an epoch. */
const U64String = z.string().regex(/^\d+$/);
const DecimalString = z.string().regex(/^\d+(\.\d+)?$/);

export const ErrorBodySchema = z.object({ error: z.object({ code: z.string(), message: z.string() }) });

export const VaultSummarySchema = z.object({
  address: z.string(),
  name: z.string(),
  status: z.string(),
  depositMint: z.string(),
  depositSymbol: z.string(),
  depositDecimals: z.number().int().nonnegative(),
  totalAssets: BaseUnits,
  /** Requests settle only after the manager approves them. Absent from older servers. */
  approvalRequired: z.boolean().optional(),
  /** The parent vault on a child vault, null on a vault that takes deposits. Absent from older servers. */
  parent: z.string().nullable().optional(),
  childCount: z.number().int().nonnegative().optional(),
  /** In manager selection: only the vault's manager may deposit. Absent from older servers. */
  selection: z.boolean().optional(),
});
export type VaultSummary = z.infer<typeof VaultSummarySchema>;

export const VaultsResponseSchema = z.object({
  vaults: z.array(VaultSummarySchema),
  /** Child vaults of the listed vaults. Absent from older servers. */
  children: z.array(VaultSummarySchema).optional(),
});

export const TokenInfoSchema = z.object({
  mint: z.string(),
  symbol: z.string(),
  decimals: z.number().int().nonnegative(),
});
export type TokenInfo = z.infer<typeof TokenInfoSchema>;

export const HoldingsSchema = z.object({
  depositToken: TokenInfoSchema,
  totalValue: BaseUnits,
  totalUsd: z.number().nullable(),
  navTotalAssets: BaseUnits,
  navDeltaBps: z.number().nullable(),
  /** True when some token has no price. Missing value is not zero. */
  partial: z.boolean(),
  unpriced: z.array(z.string()),
  tokens: z.array(
    z.object({ token: TokenInfoSchema, amount: BaseUnits, usd: z.number().nullable(), shareBps: z.number().nullable() }),
  ),
});
export type Holdings = z.infer<typeof HoldingsSchema>;

/** USD per whole token; display only. Absent from older servers. */
const PricedTokenSchema = TokenInfoSchema.extend({ priceUsd: z.number().nullable().optional() });

export const StrategySchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("jupiter"),
    address: z.string(),
    /** The token this strategy lets the vault hold; never the deposit mint. */
    targetMint: z.string(),
    symbol: z.string(),
    decimals: z.number().int().nonnegative(),
    vaultBalance: BaseUnits,
  }),
  z.object({
    type: z.literal("dlmm"),
    address: z.string(),
    position: z.string(),
    lbPair: z.string().optional(),
    tokenX: PricedTokenSchema,
    tokenY: PricedTokenSchema,
    lowerPrice: z.string(),
    upperPrice: z.string(),
    activePrice: z.string(),
    amountX: BaseUnits,
    amountY: BaseUnits,
    pendingFeeX: BaseUnits,
    pendingFeeY: BaseUnits,
    /** Position bins, both ends inclusive, and the pool's active bin when read. Absent from older servers. */
    lowerBinId: z.number().int().optional(),
    upperBinId: z.number().int().optional(),
    activeBinId: z.number().int().optional(),
    binStep: z.number().int().positive().optional(),
    /** Per-bin liquidity in base units. Absent from older servers. */
    bins: z.array(z.object({ binId: z.number().int(), amountX: BaseUnits, amountY: BaseUnits })).optional(),
    /** Unix seconds the strategy was opened. */
    createdTs: z.number().int().optional(),
    /** All-time PnL from Meteora's indexer; null when unavailable. Display only. */
    pnlUsd: z.number().nullable().optional(),
    pnlPct: z.number().nullable().optional(),
  }),
  /**
   * A Meteora DLMM limit order. An ask rests token X above the active bin and sells it for Y; a bid rests
   * token Y below it and buys X. Fills and fees stay in the order until `dlmm/limit-order/cancel` pays
   * them back to the vault.
   */
  z.object({
    type: z.literal("dlmm_limit_order"),
    address: z.string(),
    limitOrder: z.string(),
    lbPair: z.string(),
    tokenX: PricedTokenSchema,
    tokenY: PricedTokenSchema,
    side: z.enum(["ask", "bid"]),
    binStep: z.number().int().positive(),
    /** Lowest and highest bin the order rests in, both inclusive. */
    lowerBinId: z.number().int(),
    upperBinId: z.number().int(),
    activeBinId: z.number().int(),
    /** Token Y per token X, decimal-adjusted like a `dlmm` position's prices. */
    lowerPrice: z.string(),
    upperPrice: z.string(),
    activePrice: z.string(),
    /** `deposit` and `unfilled` are in the sold token (X for an ask), `proceeds` in the bought one. */
    bins: z.array(
      z.object({
        binId: z.number().int(),
        status: z.enum(["open", "partial", "filled"]),
        /** Cancelled: holds nothing and no longer counts. */
        empty: z.boolean(),
        deposit: BaseUnits,
        unfilled: BaseUnits,
        proceeds: BaseUnits,
        feeX: BaseUnits,
        feeY: BaseUnits,
      }),
    ),
    depositX: BaseUnits,
    depositY: BaseUnits,
    unfilledX: BaseUnits,
    unfilledY: BaseUnits,
    proceedsX: BaseUnits,
    proceedsY: BaseUnits,
    feeX: BaseUnits,
    feeY: BaseUnits,
    createdTs: z.number().int().optional(),
  }),
  z.object({ type: z.literal("phoenix"), address: z.string(), equity: BaseUnits, leverage: z.number().nullable() }),
  z.object({ type: z.literal("unreadable"), address: z.string(), protocol: z.string(), reason: z.string() }),
]);
export type Strategy = z.infer<typeof StrategySchema>;

const knownStrategyTypes = new Set<unknown>(StrategySchema.options.map((option) => option.shape.type.value));

/**
 * A strategy type added to the API after this SDK version is reported as `unreadable`, so one new
 * protocol does not fail the whole list. A known type with a wrong shape is still a contract mismatch.
 */
export const StrategyListSchema = z.array(
  z.preprocess((value) => {
    if (typeof value !== "object" || value === null || !("type" in value) || knownStrategyTypes.has(value.type)) return value;
    const { type, address } = value as { type: unknown; address?: unknown };
    return { type: "unreadable", address, protocol: type, reason: "Not supported by this SDK version; upgrade @hedginxyz/sdk" };
  }, StrategySchema),
);

export const QuoteSchema = z.object({
  inAmount: BaseUnits,
  outAmount: BaseUnits,
  priceImpactPct: z.string(),
  routeLabels: z.array(z.string()),
  slippageBps: z.number().int(),
});
export type Quote = z.infer<typeof QuoteSchema>;

export const PoolSearchSchema = z.object({
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  pages: z.number().int().nonnegative(),
  pools: z.array(
    z.object({
      address: z.string(),
      name: z.string(),
      tokenX: z.object({ mint: z.string(), symbol: z.string(), decimals: z.number().int().nonnegative() }),
      tokenY: z.object({ mint: z.string(), symbol: z.string(), decimals: z.number().int().nonnegative() }),
      binStep: z.number(),
      /** USD; display only. */
      tvl: z.number().nullable().optional(),
      volume24h: z.number().nullable().optional(),
      fees24h: z.number().nullable().optional(),
      /** Percent, e.g. 0.04 = 0.04 %. */
      baseFeePct: z.number().nullable().optional(),
    }),
  ),
});
export type PoolSearchPage = z.infer<typeof PoolSearchSchema>;

export const TokenDetailSchema = TokenInfoSchema.extend({
  name: z.string().optional(),
  priceUsd: z.number().nullable(),
  /** Jupiter verification; `null` when unknown. Warn before swapping an unverified token. */
  verified: z.boolean().nullable(),
});
export type TokenDetail = z.infer<typeof TokenDetailSchema>;

export const PoolInfoSchema = z.object({
  lbPair: z.string(),
  tokenX: TokenInfoSchema,
  tokenY: TokenInfoSchema,
  binStep: z.number().int().positive(),
  /** The bin holding the current price; `dlmm/open` ranges are chosen around it. */
  activeBinId: z.number().int(),
  /** Token Y per token X. */
  activePrice: z.string(),
});
export type PoolInfo = z.infer<typeof PoolInfoSchema>;

/** A DLMM Pro pool's price grid. Tick `t` is a raw price of 1.0001^t (token Y base units per token X base unit). */
const ProPoolBaseSchema = z.object({
  address: z.string(),
  tokenX: TokenInfoSchema,
  tokenY: TokenInfoSchema,
  /** Range edges and order ticks must be multiples of this. */
  tickSpacing: z.number().int().positive(),
  /** The tick holding the current price. Asks go above it, bids at or below it. */
  tickCurrentId: z.number().int(),
  /** u128 Q64.64 square root of the raw price. */
  sqrtPrice: BaseUnits,
});

/** One row of `listProPools`: a DLMM Pro pool with its liquidity, fees and state. Fee percents are of the swap amount. */
export const ProPoolSchema = ProPoolBaseSchema.extend({
  /** Base units in the pool's reserves: LP liquidity, open limit orders and unclaimed fees. */
  reserveX: BaseUnits,
  reserveY: BaseUnits,
  /** Null when a token with a non-zero reserve has no USD price. */
  tvlUsd: z.number().nullable(),
  /** The base fee charged now; null when its fee mode is unknown. */
  baseFeePct: z.number().nullable(),
  /** Base fee plus the volatility surcharge the next swap pays; null when the base fee is unknown. */
  currentFeePct: z.number().nullable(),
  /** "output": fees in the token bought. "tokenY": always in token Y. */
  feeToken: z.string(),
  /** "static", "dynamic" (a partner's config), "launch" (LPs get 80% of the fee), or "unknown". */
  poolType: z.string(),
  swapsDisabled: z.boolean(),
  depositsDisabled: z.boolean(),
  /** Activation rules or whitelists can hold back public swaps or deposits. */
  gated: z.boolean(),
  /** The pool pays liquidity-mining rewards; see `dlmm-pro/claim-reward`. */
  liquidityMining: z.boolean(),
});
export type ProPool = z.infer<typeof ProPoolSchema>;

const ProRowSchema = z.object({
  /** The Hedge Vault strategy record. */
  strategy: z.string(),
  strategyId: z.number().int(),
  /** The DLMM Pro position or limit order account. */
  address: z.string(),
  pool: ProPoolBaseSchema.extend({ rewards: z.array(z.object({ index: z.number().int(), mint: z.string() })) }),
  /** Unix seconds. */
  createdTs: z.number().int(),
  lastActionTs: z.number().int(),
});

/** Amounts are base units: what withdrawing every unlocked slot pays now, and every fee earned. */
export const ProPositionSchema = ProRowSchema.extend({
  ranges: z.array(
    z.object({
      lowerTick: z.number().int(),
      upperTick: z.number().int(),
      amountX: BaseUnits,
      amountY: BaseUnits,
      feeX: BaseUnits,
      feeY: BaseUnits,
      /** u128 liquidity, and the part locked or vesting that cannot be withdrawn. */
      liquidity: BaseUnits,
      lockedLiquidity: BaseUnits,
    }),
  ),
  amountX: BaseUnits,
  amountY: BaseUnits,
  feeX: BaseUnits,
  feeY: BaseUnits,
  /** Some range holds locked liquidity, so `dlmm-pro/close` is refused. */
  locked: z.boolean(),
  /** Value now plus money returned minus money in; null until the indexer has every cash flow. Display only. */
  pnl: z.object({ usd: z.number(), pct: z.number(), sol: z.number(), solPct: z.number() }).nullable().catch(null),
});
export type ProPosition = z.infer<typeof ProPositionSchema>;

export const ProLimitOrderSchema = ProRowSchema.extend({
  /** An ask sells token X, a bid sells token Y; null once every tick is cancelled. */
  side: z.enum(["ask", "bid"]).nullable(),
  /** `deposit` and `unfilled` are in the sold token, `proceeds` in the bought one. */
  ticks: z.array(
    z.object({
      tickId: z.number().int(),
      status: z.enum(["open", "partial", "filled", "cancelled"]),
      deposit: BaseUnits,
      unfilled: BaseUnits,
      proceeds: BaseUnits,
      feeX: BaseUnits,
      feeY: BaseUnits,
    }),
  ),
  /** What cancelling every open tick pays, by token. */
  amountX: BaseUnits,
  amountY: BaseUnits,
  feeX: BaseUnits,
  feeY: BaseUnits,
});
export type ProLimitOrder = z.infer<typeof ProLimitOrderSchema>;

/** A vault's DLMM Pro positions and limit orders, from `getDlmmPro`. */
export const DlmmProSchema = z.object({
  positions: z.array(ProPositionSchema),
  limitOrders: z.array(ProLimitOrderSchema),
  /** Strategy records whose Pro account could not be read or valued. They still exist on chain. */
  unreadable: z.array(
    z.object({
      strategy: z.string(),
      strategyId: z.number().int(),
      kind: z.enum(["position", "limit_order"]),
      address: z.string(),
      reason: z.string(),
      createdTs: z.number().int(),
      lastActionTs: z.number().int(),
    }),
  ),
});
export type DlmmPro = z.infer<typeof DlmmProSchema>;

/** A shape in the shared DLMM Pro library, from `listProStrategies`. `mine` marks shapes the key's wallet published. */
export const ProStrategySchema = z.object({
  id: z.string(),
  name: z.string(),
  /** 32 levels 0..8: 16 columns below the price, then 16 above. Pass as a `dlmm-pro/open` or limit order `shape`. */
  levels: z.array(z.number().int().min(0).max(8)).length(32),
  mine: z.boolean(),
  createdAt: z.string(),
});
export type ProStrategy = z.infer<typeof ProStrategySchema>;

const VaultStatusSchema = z.enum(["normal", "paused", "reduceOnly", "frozen"]);

export const VaultDetailSchema = VaultSummarySchema.extend({
  id: U64String,
  status: VaultStatusSchema,
  /** Scaled by 1e9: "1000000000" means one deposit-mint base unit per share base unit. */
  navPerShare: BaseUnits,
  depositCap: BaseUnits,
  performanceFeeBps: z.number().int().nonnegative(),
  managementFeeBps: z.number().int().nonnegative(),
  /** Unix seconds. */
  lastNavTs: z.number().int(),
  authority: z.string(),
  shareMint: z.string(),
  shareSupply: BaseUnits,
  /** The share token's Metaplex symbol; null until its metadata is created. Absent from older servers. */
  shareSymbol: z.string().nullable().optional(),
  idleBalance: BaseUnits,
  /** Non-deposit tokens outside any strategy. The server may omit this; absent means unknown, not empty. */
  unmanagedHoldings: z.array(z.object({ token: TokenInfoSchema, amount: BaseUnits })).optional(),
  pendingDeposits: BaseUnits,
  pendingWithdrawalShares: BaseUnits,
  unclaimedManagerFeeShares: BaseUnits,
  unclaimedPlatformFeeShares: BaseUnits,
  epochOutflow: BaseUnits,
  highWaterMark: BaseUnits,
  navEpoch: U64String,
  minDeposit: BaseUnits,
  minWithdrawalShares: BaseUnits,
  depositPaused: z.boolean(),
  withdrawalPaused: z.boolean(),
  pendingPerformanceFeeBps: z.number().int().nonnegative(),
  pendingManagementFeeBps: z.number().int().nonnegative(),
  /** Unix seconds when the pending fees apply. */
  feeEffectiveTs: z.number().int(),
  openStrategyCount: z.number().int().nonnegative(),
  protocol: z.object({
    status: VaultStatusSchema,
    maxEpochOutflowBps: z.number().int().nonnegative(),
    maxSlippageBps: z.number().int().nonnegative(),
  }),
});
export type VaultDetail = z.infer<typeof VaultDetailSchema>;

/** One posted NAV, oldest first in the list. */
export const NavHistoryPointSchema = z.object({
  epoch: z.number().int().nonnegative(),
  /** Unix seconds; null for rows recorded without a timestamp. */
  ts: z.number().int().nullable(),
  totalAssets: BaseUnits,
  /** Scaled by 1e9, as in `VaultDetail.navPerShare`. */
  navPerShare: BaseUnits,
  highWaterMark: BaseUnits,
  /** Set by an admin `nav_override`, not by the keeper. */
  overridden: z.boolean(),
});
export type NavHistoryPoint = z.infer<typeof NavHistoryPointSchema>;

const requestFields = {
  owner: z.string(),
  /** The request settles at the first NAV epoch after this one. */
  epoch: U64String,
  /** Unix seconds. */
  createdTs: z.number().int(),
  /**
   * `resolvable` once a later NAV epoch is posted. `frozen` once a newer epoch starts before its NAV lands:
   * neither claimable nor cancellable until then.
   */
  state: z.enum(["pending", "resolvable", "frozen"]),
  cancellable: z.boolean(),
  /**
   * On a vault that requires approval, true until the manager approves this request's current amount; it
   * cannot settle until then and stays cancellable. Absent from older servers.
   */
  awaitingApproval: z.boolean().optional(),
};

export const RequestQueueSchema = z.object({
  /** Oldest first. `amount` is deposit-mint base units. */
  deposits: z.array(z.object({ ...requestFields, amount: BaseUnits })),
  /** Oldest first. `shares` is share base units. */
  withdrawals: z.array(z.object({ ...requestFields, shares: BaseUnits })),
});
export type RequestQueue = z.infer<typeof RequestQueueSchema>;

export const StrategyHistoryItemSchema = z.object({
  strategy: z.string(),
  id: z.number().int().nullable(),
  /** Null when the type is unknown, including one added to the API after this SDK version. */
  type: z.enum(["jupiter", "dlmm", "dlmm_limit_order", "phoenix"]).nullable().catch(null),
  protocolAccount: z.string().nullable(),
  /** Unix seconds. */
  openedTs: z.number().int().nullable(),
  closedTs: z.number().int(),
  openSignature: z.string().nullable(),
  closeSignature: z.string(),
  /** False for strategies opened before exact accounting existed; their totals may be incomplete. */
  exact: z.boolean(),
  /** Per-mint cash flows in that mint's base units. */
  tokens: z.array(
    z.object({
      mint: z.string(),
      /** Null when token metadata was unavailable. */
      symbol: z.string().nullable(),
      decimals: z.number().int().nonnegative().nullable(),
      uiMultiplier: z.number().optional(),
      contributed: BaseUnits,
      returned: BaseUnits,
      feesGross: BaseUnits,
      feesTreasury: BaseUnits,
      feesRetained: BaseUnits,
      /** returned + feesRetained - contributed; negative for a loss. */
      realizedPnl: SignedBaseUnits,
    }),
  ),
});
export type StrategyHistoryItem = z.infer<typeof StrategyHistoryItemSchema>;

export const PhoenixManagerSchema = z.object({
  /** `none`: no strategy; `registered`: strategy exists, trader not onboarded; `ready`: can deposit and trade. */
  status: z.enum(["none", "registered", "ready"]),
  /** Phoenix strategies need a USDC deposit mint. */
  usdcVault: z.boolean(),
  traderAccount: z.string(),
  markets: z.array(
    z.object({
      symbol: z.string(),
      name: z.string(),
      category: z.string(),
      maxLeverage: z.number(),
      /** USD per base unit; "0" when the mark is unavailable. */
      markPrice: DecimalString,
      tickSize: z.number(),
      baseLotsDecimals: z.number().int(),
      /** Fractions, e.g. 0.00035 = 3.5 bps. */
      takerFee: z.number(),
      makerFee: z.number(),
    }),
  ),
  /** Null when Phoenix's API is unavailable. */
  openOrders: z
    .array(
      z.object({
        symbol: z.string(),
        side: z.enum(["long", "short"]),
        /** USD per base unit and remaining base units, as Phoenix reports them. */
        price: z.string(),
        size: z.string(),
        priceInTicks: U64String,
        orderSequenceNumber: U64String,
        reduceOnly: z.boolean(),
      }),
    )
    .nullable(),
  /** USDC base units; null when Phoenix's API is unavailable. Signed because the app passes Phoenix's number through. */
  withdrawable: SignedBaseUnits.nullable(),
  /** Margin summary in USDC base units; null before onboarding or when Phoenix's API is unavailable. */
  account: z
    .object({
      collateral: SignedBaseUnits,
      equity: SignedBaseUnits,
      initialMargin: SignedBaseUnits,
      maintenanceMargin: SignedBaseUnits,
      withdrawable: SignedBaseUnits,
      riskState: z.string(),
      /** USD decimal strings by market symbol. */
      liquidationPrices: z.record(z.string()),
    })
    .nullable(),
  /** Armed take-profit / stop-loss brackets; null when unreadable. Absent from older servers. */
  tpSl: z
    .array(
      z.object({
        symbol: z.string(),
        index: z.number().int().nonnegative(),
        /** USD decimal strings; null when that trigger is not armed. */
        greaterPrice: DecimalString.nullable(),
        lessPrice: DecimalString.nullable(),
        /** The position side the bracket closes. */
        closes: z.enum(["long", "short"]),
      }),
    )
    .nullable()
    .optional(),
});
export type PhoenixManager = z.infer<typeof PhoenixManagerSchema>;

export const vaultData = <T extends z.ZodTypeAny>(data: T) => z.object({ vault: z.string(), data });

export const BuiltStepSchema = z
  .object({
    /** Unsigned base64 v0 transaction. */
    transaction: z.string().min(1),
    simulation: z.object({ unitsConsumed: z.number(), deferred: z.boolean().optional() }),
    /** Short-lived (90 s) proof that the API built this exact message for this key. */
    ticket: z.string().min(1),
    blockhash: z.string().min(1),
    sendConcurrently: z.boolean().optional(),
    next: z.object({ path: z.string().regex(/^[a-z0-9/-]+$/), body: z.record(z.unknown()) }).optional(),
  })
  .passthrough();
export type BuiltStep = z.infer<typeof BuiltStepSchema>;

export const BuildResponseSchema = z.object({
  vault: z.string(),
  result: z.union([BuiltStepSchema, z.array(BuiltStepSchema).min(1)]),
});

export const SendResponseSchema = z.object({
  signature: z.string().min(1),
  receipt: z.string().min(1),
  status: z.enum(["pending", "unknown"]),
});
export type SendResult = z.infer<typeof SendResponseSchema>;

export const StatusResponseSchema = z.discriminatedUnion("status", [
  z.object({ status: z.literal("pending") }),
  z.object({ status: z.literal("confirmed") }),
  z.object({ status: z.literal("expired") }),
  z.object({ status: z.literal("failed"), code: z.string(), message: z.string() }),
]);
export type TransactionStatus = z.infer<typeof StatusResponseSchema>;
