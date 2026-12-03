import { ComputeBudgetProgram, Keypair, PublicKey, TransactionInstruction, TransactionMessage, VersionedTransaction } from "@solana/web3.js";
import { describe, expect, it, vi } from "vitest";
import { createHedgeClient } from "../src/client";
import { ApiError } from "../src/errors";
import type { ActionRequest } from "../src/actions";
import { PHOENIX_PROGRAM_ID, keypairSigner } from "../src/signer";
import { SDK_VERSION } from "../src/version";
import { SOL, USDC, VAULT, holdings, navHistory, phoenixView, quote, requestQueue, strategyHistory, vaultDetail } from "./fixtures";

const vault = {
  address: "Vau1t111111111111111111111111111111111111111",
  name: "Demo",
  status: "active",
  depositMint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  depositSymbol: "USDC",
  depositDecimals: 6,
  totalAssets: "1500000",
  navPerShare: "1000000",
};

function stubFetch(status: number, body: unknown) {
  return vi.fn(async () => new Response(JSON.stringify(body), { status }));
}

describe("createHedgeClient", () => {
  it("lists vaults with the bearer key on the V1 path", async () => {
    const fetch = stubFetch(200, { vaults: [vault] });
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "hv1_demo_secret", fetch });
    const vaults = await api.listVaults();
    expect(vaults).toEqual([
      { address: vault.address, name: "Demo", status: "active", depositMint: vault.depositMint, depositSymbol: "USDC", depositDecimals: 6, totalAssets: "1500000" },
    ]);
    expect(fetch).toHaveBeenCalledWith(
      "https://example.test/api/external/v1/vaults",
      expect.objectContaining({ headers: { Authorization: "Bearer hv1_demo_secret", "User-Agent": `hedginxyz-sdk/${SDK_VERSION}` } }),
    );
  });
  it("warns once per client when the server advertises a newer SDK, on success and error replies", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { "x-hedge-sdk-latest": "99.0.0" } });
    const fetch = vi.fn(async () => reply(200, { vaults: [vault] }));
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    await api.listVaults();
    await api.listVaults();
    expect(warn.mock.calls).toEqual([[`@hedginxyz/sdk ${SDK_VERSION} is out of date; 99.0.0 is available. Run: yarn upgrade @hedginxyz/sdk@latest`]]);
    fetch.mockImplementation(async () => reply(401, { error: { code: "unauthorized", message: "Invalid API key" } }));
    const other = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    await expect(other.listVaults()).rejects.toMatchObject({ code: "unauthorized" });
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
  });
  it("stays quiet when the advertised SDK is the same, older, or malformed", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    for (const latest of [SDK_VERSION, "0.0.1", "latest", "1.0", "1.0.0-beta.1"]) {
      const fetch = vi.fn(async () => new Response(JSON.stringify({ vaults: [] }), { status: 200, headers: { "x-hedge-sdk-latest": latest } }));
      await createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch }).listVaults();
    }
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });
  it("surfaces the documented error body", async () => {
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch: stubFetch(401, { error: { code: "unauthorized", message: "Invalid API key" } }) });
    await expect(api.listVaults()).rejects.toEqual(new ApiError(401, "unauthorized", "Invalid API key"));
    await expect(api.listVaults()).rejects.toMatchObject({ status: 401, code: "unauthorized" });
  });
  it("flags a success body that breaks the contract", async () => {
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch: stubFetch(200, { vaults: [{ ...vault, totalAssets: 1.5 }] }) });
    await expect(api.listVaults()).rejects.toMatchObject({ code: "contract_mismatch" });
  });

  it("reads holdings from the vault-scoped path", async () => {
    const fetch = stubFetch(200, { vault: VAULT, data: holdings });
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    expect(await api.getHoldings(VAULT)).toEqual(holdings);
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/vaults/${VAULT}/holdings`, expect.anything());
  });
  it("sends quote parameters as query strings", async () => {
    const fetch = stubFetch(200, { vault: VAULT, data: quote });
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    expect(await api.getQuote({ vault: VAULT, inputMint: USDC, outputMint: SOL, amount: "1000000", slippageBps: 50 })).toEqual(quote);
    expect(fetch).toHaveBeenCalledWith(
      `https://example.test/api/external/v1/jupiter/quote?vault=${VAULT}&inputMint=${USDC}&outputMint=${SOL}&amount=1000000&slippageBps=50`,
      expect.anything(),
    );
  });
  it("lists a strategy type the contract does not know as unreadable", async () => {
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch: stubFetch(200, { vault: VAULT, data: [{ type: "mystery", address: "x" }] }) });
    expect(await api.getStrategies(VAULT)).toEqual([
      { type: "unreadable", address: "x", protocol: "mystery", reason: "Not supported by this SDK version; upgrade @hedginxyz/sdk" },
    ]);
  });
  it("rejects an unknown strategy type without an address", async () => {
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch: stubFetch(200, { vault: VAULT, data: [{ type: "mystery" }] }) });
    await expect(api.getStrategies(VAULT)).rejects.toMatchObject({ code: "contract_mismatch" });
  });

  it("accepts the docs' base URL form", async () => {
    const fetch = stubFetch(200, { vaults: [] });
    await createHedgeClient({ baseUrl: "https://hedgin.xyz/api/external/v1/", apiKey: "k", fetch }).listVaults();
    expect(fetch).toHaveBeenCalledWith("https://hedgin.xyz/api/external/v1/vaults", expect.anything());
  });

  it("reads a pasted mint's details with the vault scope", async () => {
    const token = { mint: SOL, symbol: "SOL", decimals: 9, priceUsd: 150, verified: true, logo: null };
    const fetch = stubFetch(200, { vault: VAULT, data: token });
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    expect(await api.getToken(VAULT, SOL)).toEqual({ mint: SOL, symbol: "SOL", decimals: 9, priceUsd: 150, verified: true });
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/tokens/${SOL}?vault=${VAULT}`, expect.anything());
  });

  it("reads one pool's active bin with the vault scope", async () => {
    const pool = { lbPair: "Pool1", tokenX: { mint: SOL, symbol: "SOL", decimals: 9 }, tokenY: { mint: USDC, symbol: "USDC", decimals: 6 }, binStep: 10, activeBinId: -5, activePrice: "150" };
    const fetch = stubFetch(200, { vault: VAULT, data: pool });
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    expect(await api.getPool(VAULT, "Pool1")).toEqual(pool);
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/dlmm/pools/Pool1?vault=${VAULT}`, expect.anything());
  });

  it("searches pools with the vault scope", async () => {
    const fetch = stubFetch(200, { vault: VAULT, data: { total: 0, page: 2, pages: 0, pools: [] } });
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    expect(await api.searchPools(VAULT, "SOL", 2)).toEqual({ total: 0, page: 2, pages: 0, pools: [] });
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/dlmm/pools?vault=${VAULT}&query=SOL&page=2`, expect.anything());
  });

  it("keeps an LP position's token prices, Meteora PnL, and open time", async () => {
    const tokenX = { mint: SOL, symbol: "SOL", decimals: 9, priceUsd: 150, logo: null };
    const tokenY = { mint: USDC, symbol: "USDC", decimals: 6, priceUsd: 1, logo: null };
    const dlmm = {
      type: "dlmm", address: "S1", position: "P1", lbPair: "Pool1", tokenX, tokenY, lowerPrice: "140", upperPrice: "160", activePrice: "150",
      amountX: "1", amountY: "2", pendingFeeX: "0", pendingFeeY: "0", createdTs: 1_700_000_000, pnlUsd: -1.5, pnlPct: -2.25, bins: [],
    };
    const fetch = stubFetch(200, { vault: VAULT, data: [dlmm] });
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    const [strategy] = await api.getStrategies(VAULT);
    expect(strategy).toMatchObject({ tokenX: { priceUsd: 150 }, tokenY: { priceUsd: 1 }, createdTs: 1_700_000_000, pnlUsd: -1.5, pnlPct: -2.25 });
  });

  it("keeps a pool's fee, TVL, and 24h volume from search results", async () => {
    const tokenX = { mint: SOL, symbol: "SOL", decimals: 9 };
    const tokenY = { mint: USDC, symbol: "USDC", decimals: 6 };
    const found = { address: "Pool1", name: "SOL-USDC", tokenX, tokenY, binStep: 20, baseFeePct: 0.2, tvl: 1_250_000, volume24h: 340_000, fees24h: 680, currentPrice: 150 };
    const fetch = stubFetch(200, { vault: VAULT, data: { total: 1, page: 1, pages: 1, pools: [found] } });
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    expect((await api.searchPools(VAULT, "SOL")).pools).toEqual([
      { address: "Pool1", name: "SOL-USDC", tokenX, tokenY, binStep: 20, baseFeePct: 0.2, tvl: 1_250_000, volume24h: 340_000, fees24h: 680 },
    ]);
  });
});

describe("execute", () => {
  const PROGRAM_ID = "r2ahBQ6gbPCJ9FxBymYcXuwXi8NmenRry7SE7QR7FAt";
  const manager = Keypair.generate();

  function unsignedSwap(payer = manager.publicKey): string {
    const message = new TransactionMessage({
      payerKey: payer,
      recentBlockhash: Keypair.generate().publicKey.toBase58(),
      instructions: [new TransactionInstruction({ programId: new PublicKey(PROGRAM_ID), keys: [], data: Buffer.from([1]) })],
    }).compileToV0Message();
    return Buffer.from(new VersionedTransaction(message).serialize()).toString("base64");
  }

  /** Routes the three write endpoints like the V1 API does. */
  function writeApi(transaction: string) {
    const requests: { path: string; body: unknown }[] = [];
    const fetch = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
      const url = new URL(String(input));
      const body: unknown = init?.body ? JSON.parse(String(init.body)) : undefined;
      requests.push({ path: url.pathname + url.search, body });
      if (url.pathname.endsWith("/transactions/jupiter/swap")) {
        return Response.json({ vault: VAULT, result: { transaction, simulation: { unitsConsumed: 1 }, ticket: "tk", blockhash: "bh" } });
      }
      if (url.pathname.endsWith("/transactions/send")) return Response.json({ signature: "sig1", receipt: "rc1", status: "pending" });
      if (url.pathname.endsWith("/transactions/status")) return Response.json({ status: "confirmed" });
      return Response.json({ error: { code: "NotFound", message: "?" } }, { status: 404 });
    });
    return { fetch, requests };
  }

  const swap = { action: "jupiter/swap", vault: VAULT, sourceMint: USDC, destinationMint: SOL, amount: "1000000", slippageBps: 50 } as const;

  it("runs build → sign → send → status in one call without sending payer", async () => {
    const { fetch, requests } = writeApi(unsignedSwap());
    const outcome = await createHedgeClient({ apiKey: "k", fetch }).execute(swap, keypairSigner(manager));
    expect(outcome).toEqual({ kind: "confirmed", signatures: ["sig1"] });
    expect(requests.map((r) => r.path)).toEqual([
      "/api/external/v1/transactions/jupiter/swap",
      "/api/external/v1/transactions/send",
      "/api/external/v1/transactions/status?receipt=rc1",
    ]);
    expect(requests[0]?.body).toEqual({ vault: VAULT, sourceMint: USDC, destinationMint: SOL, amount: "1000000", slippageBps: 50 });
    const sent = requests[1]?.body as { transaction: string; ticket: string };
    expect(sent.ticket).toBe("tk");
    expect(VersionedTransaction.deserialize(Buffer.from(sent.transaction, "base64")).signatures[0]?.some((b) => b !== 0)).toBe(true);
  });

  it("refuses a build paid by another wallet and sends nothing", async () => {
    const { fetch, requests } = writeApi(unsignedSwap(Keypair.generate().publicKey));
    const outcome = await createHedgeClient({ apiKey: "k", fetch }).execute(swap, keypairSigner(manager));
    expect(outcome.kind).toBe("refused");
    expect(requests).toHaveLength(1);
  });

  describe("maxPriceImpactBps", () => {
    const buildBody = async (opts: { maxPriceImpactBps?: number }, action: string, body: Record<string, unknown>) => {
      const { fetch, requests } = writeApi(unsignedSwap());
      await createHedgeClient({ apiKey: "k", fetch, ...opts }).build(action, body).catch(() => undefined);
      return requests[0]?.body as Record<string, unknown>;
    };

    it("adds the client option to a swap-capable build body", async () => {
      expect(await buildBody({ maxPriceImpactBps: 300 }, "jupiter/swap", { ...swap })).toMatchObject({ slippageBps: 50, maxPriceImpactBps: 300 });
    });
    it("lets a per-action value override the client option", async () => {
      expect(await buildBody({ maxPriceImpactBps: 300 }, "jupiter/swap", { ...swap, maxPriceImpactBps: 100 })).toMatchObject({ maxPriceImpactBps: 100 });
    });
    it("adds the client option when the action's value is explicitly undefined", async () => {
      expect(await buildBody({ maxPriceImpactBps: 300 }, "jupiter/swap", { ...swap, maxPriceImpactBps: undefined })).toMatchObject({ maxPriceImpactBps: 300 });
    });
    it("leaves the body unchanged when neither is set", async () => {
      expect(await buildBody({}, "jupiter/swap", { ...swap })).not.toHaveProperty("maxPriceImpactBps");
    });
    it("never adds it to other actions", async () => {
      expect(await buildBody({ maxPriceImpactBps: 300 }, "vault/update", { vault: VAULT })).not.toHaveProperty("maxPriceImpactBps");
    });
    it("carries it on the execute path", async () => {
      const { fetch, requests } = writeApi(unsignedSwap());
      await createHedgeClient({ apiKey: "k", fetch, maxPriceImpactBps: 300 }).execute(swap, keypairSigner(manager));
      expect(requests[0]?.body).toMatchObject({ maxPriceImpactBps: 300 });
    });
  });
});

describe("vault reads", () => {
  const api = (body: unknown) => {
    const fetch = stubFetch(200, { vault: VAULT, data: body });
    return { fetch, client: createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch }) };
  };
  const get = expect.objectContaining({ method: "GET" });

  it("lists DLMM Pro pools with the vault scope", async () => {
    const pool = {
      address: "Poo1111111111111111111111111111111111111111", tokenX: { mint: SOL, symbol: "SOL", decimals: 9 }, tokenY: { mint: USDC, symbol: "USDC", decimals: 6 },
      tickSpacing: 16, tickCurrentId: -20_000, sqrtPrice: "18446744073709551616", reserveX: "5", reserveY: "6", tvlUsd: null, baseFeePct: 0.25,
      currentFeePct: 0.3, feeToken: "output", poolType: "static", swapsDisabled: false, depositsDisabled: false, gated: false, liquidityMining: true,
      creator: "ignored by the sdk",
    };
    const fetch = stubFetch(200, { vault: VAULT, data: [pool] });
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    const { creator: _creator, ...kept } = pool;
    expect(await api.listProPools(VAULT)).toEqual([kept]);
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/dlmm-pro/pools?vault=${VAULT}`, expect.anything());
  });
  it("lists the DLMM Pro shape library with the vault scope and refuses a shape that is not 32 levels", async () => {
    const shape = { id: "7", name: "Ladder", levels: [...Array(16).fill(0), ...Array(16).fill(8)], mine: true, createdAt: "2026-12-03T00:00:00.000Z" };
    const { fetch, client } = api([shape]);
    expect(await client.listProStrategies(VAULT)).toEqual([shape]);
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/dlmm-pro/strategies?vault=${VAULT}`, get);
    await expect(api([{ ...shape, levels: [1, 2, 3] }]).client.listProStrategies(VAULT)).rejects.toThrow();
  });
  it("reads the vault's DLMM Pro positions and orders, keeping a position whose PnL the server shaped differently", async () => {
    const pool = { address: "P", tokenX: { mint: SOL, symbol: "SOL", decimals: 9 }, tokenY: { mint: USDC, symbol: "USDC", decimals: 6 },
      tickSpacing: 16, tickCurrentId: 0, sqrtPrice: "1", rewards: [] };
    const row = { strategy: "S", strategyId: 3, address: "A", pool, createdTs: 1, lastActionTs: 2 };
    const sums = { amountX: "1", amountY: "2", feeX: "0", feeY: "0" };
    const data = {
      positions: [{ ...row, ...sums, locked: false, pnl: { usd: "bad" },
        ranges: [{ lowerTick: -16, upperTick: 16, ...sums, liquidity: "9", lockedLiquidity: "0" }] }],
      limitOrders: [{ ...row, ...sums, side: "ask", ticks: [{ tickId: 32, status: "partial", deposit: "5", unfilled: "1", proceeds: "4", feeX: "0", feeY: "0" }] }],
      unreadable: [],
    };
    const fetch = stubFetch(200, { vault: VAULT, data });
    const api = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    const pro = await api.getDlmmPro(VAULT);
    expect(pro.positions[0]?.pnl).toBeNull();
    expect(pro.limitOrders[0]?.ticks[0]).toEqual(data.limitOrders[0]?.ticks[0]);
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/vaults/${VAULT}/dlmm-pro`, expect.anything());
  });

  it("reads the vault detail from the vault root", async () => {
    const { fetch, client } = api(vaultDetail);
    expect(await client.getVault(VAULT)).toEqual(vaultDetail);
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/vaults/${VAULT}`, get);
  });
  it("reads NAV history with and without a limit", async () => {
    const { fetch, client } = api(navHistory);
    expect(await client.getNavHistory(VAULT, 5)).toEqual(navHistory);
    await client.getNavHistory(VAULT);
    expect(fetch).toHaveBeenNthCalledWith(1, `https://example.test/api/external/v1/vaults/${VAULT}/nav?limit=5`, get);
    expect(fetch).toHaveBeenNthCalledWith(2, `https://example.test/api/external/v1/vaults/${VAULT}/nav`, get);
  });
  it("reads the request queue", async () => {
    const { fetch, client } = api(requestQueue);
    expect(await client.getRequests(VAULT)).toEqual(requestQueue);
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/vaults/${VAULT}/requests`, get);
  });
  it("reads strategy history", async () => {
    const { fetch, client } = api(strategyHistory);
    expect(await client.getStrategyHistory(VAULT)).toEqual(strategyHistory);
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/vaults/${VAULT}/strategy-history`, get);
  });
  it("reads the Phoenix view", async () => {
    const { fetch, client } = api(phoenixView);
    expect(await client.getPhoenix(VAULT)).toEqual(phoenixView);
    expect(fetch).toHaveBeenCalledWith(`https://example.test/api/external/v1/vaults/${VAULT}/phoenix`, get);
  });
  it("surfaces the history service being unconfigured", async () => {
    const fetch = stubFetch(503, { error: { code: "HistoryUnavailable", message: "Service temporarily unavailable" } });
    const client = createHedgeClient({ baseUrl: "https://example.test", apiKey: "k", fetch });
    await expect(client.getNavHistory(VAULT)).rejects.toMatchObject({ status: 503, code: "HistoryUnavailable" });
  });
});

const PROGRAM = new PublicKey("r2ahBQ6gbPCJ9FxBymYcXuwXi8NmenRry7SE7QR7FAt");
const PHOENIX = new PublicKey(PHOENIX_PROGRAM_ID);

function unsigned(payer: PublicKey, instructions: TransactionInstruction[]): string {
  const message = new TransactionMessage({ payerKey: payer, recentBlockhash: Keypair.generate().publicKey.toBase58(), instructions }).compileToV0Message();
  return Buffer.from(new VersionedTransaction(message).serialize()).toString("base64");
}

/** Records every request and answers builds, sends, submits, and status like the V1 API. */
function routedApi(routes: { build: () => string; submit?: () => Response; status?: () => Response }) {
  const requests: { method: string; path: string; body: unknown }[] = [];
  const fetch = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
    const url = new URL(String(input));
    const path = url.pathname.replace("/api/external/v1", "");
    requests.push({ method: init?.method ?? "GET", path: path + url.search, body: init?.body ? JSON.parse(String(init.body)) : undefined });
    if (path === "/transactions/send") return Response.json({ signature: "sig1", receipt: "rc1", status: "pending" });
    if (path === "/transactions/phoenix/onboard/submit") return routes.submit?.() ?? Response.json({ signature: "onb1", receipt: "rc-onb", status: "pending" });
    if (path === "/transactions/status") return routes.status?.() ?? Response.json({ status: "confirmed" });
    const vault = path === "/transactions/vault/initialize" ? "NewVau1t11111111111111111111111111111111111" : VAULT;
    return Response.json({ vault, result: { transaction: routes.build(), simulation: { unitsConsumed: 0, deferred: true }, ticket: "tk", blockhash: "bh" } });
  });
  return { fetch, requests };
}

describe("new builder actions", () => {
  const manager = Keypair.generate();
  const vaultIx = new TransactionInstruction({ programId: PROGRAM, keys: [], data: Buffer.from([1]) });

  const cases: { request: ActionRequest; path: string; body: Record<string, unknown> }[] = [
    {
      request: { action: "phoenix/tpsl", vault: VAULT, symbol: "SOL", takeProfit: "120", stopLoss: "140" },
      path: "/transactions/phoenix/tpsl",
      body: { vault: VAULT, symbol: "SOL", takeProfit: "120", stopLoss: "140" },
    },
    {
      request: { action: "phoenix/tpsl", vault: VAULT, symbol: "SOL", takeProfit: null, stopLoss: null },
      path: "/transactions/phoenix/tpsl",
      body: { vault: VAULT, symbol: "SOL", takeProfit: null, stopLoss: null },
    },
    {
      request: { action: "phoenix/order", vault: VAULT, symbol: "SOL", side: "short", size: "0.5", reduceOnly: false, order: { type: "market", slippageBps: 100 } },
      path: "/transactions/phoenix/order",
      body: { vault: VAULT, symbol: "SOL", side: "short", size: "0.5", reduceOnly: false, order: { type: "market", slippageBps: 100 } },
    },
    {
      request: { action: "phoenix/cancel", vault: VAULT, symbol: "SOL", orders: [{ priceInTicks: "140000", orderSequenceNumber: "9" }] },
      path: "/transactions/phoenix/cancel",
      body: { vault: VAULT, symbol: "SOL", orders: [{ priceInTicks: "140000", orderSequenceNumber: "9" }] },
    },
    {
      request: { action: "vault/initialize", name: "Bot", depositMint: USDC, performanceFeeBps: 2000, managementFeeBps: 200, depositCap: "0", minDeposit: "1000000", minWithdrawalShares: "1" },
      path: "/transactions/vault/initialize",
      body: { name: "Bot", depositMint: USDC, performanceFeeBps: 2000, managementFeeBps: 200, depositCap: "0", minDeposit: "1000000", minWithdrawalShares: "1" },
    },
    { request: { action: "vault/update", vault: VAULT, withdrawalPaused: true }, path: "/transactions/vault/update", body: { vault: VAULT, withdrawalPaused: true } },
    { request: { action: "dlmm/initialize", vault: VAULT, lbPair: "Pool1", width: 20 }, path: "/transactions/dlmm/initialize", body: { vault: VAULT, lbPair: "Pool1", width: 20 } },
    {
      request: { action: "jupiter/sweep", vault: VAULT, mint: SOL, slippageBps: 100 },
      path: "/transactions/jupiter/sweep",
      body: { vault: VAULT, mint: SOL, slippageBps: 100 },
    },
    {
      request: {
        action: "phoenix/order", vault: VAULT, symbol: "SOL", side: "long", size: "1", reduceOnly: false,
        order: { type: "market", slippageBps: 50 }, tpSl: { takeProfit: "180", stopLoss: null },
      },
      path: "/transactions/phoenix/order",
      body: { vault: VAULT, symbol: "SOL", side: "long", size: "1", reduceOnly: false, order: { type: "market", slippageBps: 50 }, tpSl: { takeProfit: "180", stopLoss: null } },
    },
    {
      request: { action: "dlmm/limit-order/cancel", vault: VAULT, limitOrder: "Lo1" },
      path: "/transactions/dlmm/limit-order/cancel",
      body: { vault: VAULT, limitOrder: "Lo1" },
    },
  ];

  it("signs a limit order the API already co-signed with the order's new key", async () => {
    const order = Keypair.generate();
    const build = () => {
      const ix = new TransactionInstruction({ programId: PROGRAM, keys: [{ pubkey: order.publicKey, isSigner: true, isWritable: true }], data: Buffer.from([2]) });
      const message = new TransactionMessage({ payerKey: manager.publicKey, recentBlockhash: Keypair.generate().publicKey.toBase58(), instructions: [ix] }).compileToV0Message();
      const tx = new VersionedTransaction(message);
      tx.sign([order]);
      return Buffer.from(tx.serialize()).toString("base64");
    };
    const { fetch, requests } = routedApi({ build });
    const request: ActionRequest = { action: "dlmm/limit-order/place", vault: VAULT, lbPair: "Pool1", side: "ask", bins: [{ binId: 5, amount: "1000" }] };
    expect(await createHedgeClient({ apiKey: "k", fetch }).execute(request, keypairSigner(manager))).toEqual({ kind: "confirmed", signatures: ["sig1"] });
    expect(requests[0]).toMatchObject({ path: "/transactions/dlmm/limit-order/place", body: { vault: VAULT, lbPair: "Pool1", side: "ask", bins: [{ binId: 5, amount: "1000" }] } });
    const sent = VersionedTransaction.deserialize(Buffer.from((requests[1]?.body as { transaction: string }).transaction, "base64"));
    expect(sent.signatures.every((signature) => signature.some((byte) => byte !== 0))).toBe(true);
  });

  it.each(cases)("$path posts its body without payer and confirms", async ({ request, path, body }) => {
    const { fetch, requests } = routedApi({ build: () => unsigned(manager.publicKey, [vaultIx]) });
    const outcome = await createHedgeClient({ apiKey: "k", fetch }).execute(request, keypairSigner(manager));
    expect(outcome).toEqual({ kind: "confirmed", signatures: ["sig1"] });
    expect(requests.map((r) => `${r.method} ${r.path}`)).toEqual([`POST ${path}`, "POST /transactions/send", "GET /transactions/status?receipt=rc1"]);
    expect(requests[0]?.body).toEqual(body);
  });
});

describe("onboardPhoenix", () => {
  const manager = Keypair.generate();
  const onboarder = Keypair.generate().publicKey;
  const phoenixIx = new TransactionInstruction({ programId: PHOENIX, keys: [{ pubkey: onboarder, isSigner: true, isWritable: false }], data: Buffer.from([7]) });
  const clock = () => {
    const state = { t: 0 };
    return { state, options: { sleep: async (ms: number) => void (state.t += ms), now: () => state.t } };
  };

  it("builds, signs as fee payer, submits to Phoenix, and polls to confirmation", async () => {
    const { fetch, requests } = routedApi({ build: () => unsigned(manager.publicKey, [phoenixIx]) });
    const outcome = await createHedgeClient({ apiKey: "k", fetch }).onboardPhoenix(VAULT, keypairSigner(manager));
    expect(outcome).toEqual({ kind: "confirmed", signatures: ["onb1"] });
    expect(requests.map((r) => `${r.method} ${r.path}`)).toEqual([
      "POST /transactions/phoenix/onboard",
      "POST /transactions/phoenix/onboard/submit",
      "GET /transactions/status?receipt=rc-onb",
    ]);
    expect(requests[0]?.body).toEqual({ vault: VAULT });
    const submitted = requests[1]?.body as { transaction: string; ticket: string };
    expect(submitted.ticket).toBe("tk");
    const signatures = VersionedTransaction.deserialize(Buffer.from(submitted.transaction, "base64")).signatures;
    expect(signatures.map((sig) => sig.some((b) => b !== 0))).toEqual([true, false]);
  });

  it("refuses an onboarding transaction that calls another program", async () => {
    const { fetch, requests } = routedApi({ build: () => unsigned(manager.publicKey, [phoenixIx, ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 1 })]) });
    const outcome = await createHedgeClient({ apiKey: "k", fetch }).onboardPhoenix(VAULT, keypairSigner(manager));
    expect(outcome).toEqual({ kind: "refused", signatures: [], reason: "Unexpected program ComputeBudget111111111111111111111111111111" });
    expect(requests).toHaveLength(1);
  });

  it("refuses an onboarding transaction paid by another wallet", async () => {
    const other = Keypair.generate().publicKey;
    const { fetch, requests } = routedApi({ build: () => unsigned(other, [phoenixIx]) });
    const outcome = await createHedgeClient({ apiKey: "k", fetch }).onboardPhoenix(VAULT, keypairSigner(manager));
    expect(outcome).toEqual({ kind: "refused", signatures: [], reason: `Fee payer ${other.toBase58()} is not the signer's key` });
    expect(requests).toHaveLength(1);
  });

  it("reports an ambiguous submit as unresolved without resubmitting or rebuilding", async () => {
    const { fetch, requests } = routedApi({
      build: () => unsigned(manager.publicKey, [phoenixIx]),
      submit: () => Response.json({ signature: "onb1", receipt: "rc-onb", status: "unknown" }),
      status: () => Response.json({ status: "pending" }),
    });
    const { state, options } = clock();
    const outcome = await createHedgeClient({ apiKey: "k", fetch }).onboardPhoenix(VAULT, keypairSigner(manager), options);
    expect(outcome).toEqual({ kind: "unresolved", signatures: ["onb1"], pending: ["onb1"] });
    expect(requests.filter((r) => r.method === "POST").map((r) => r.path)).toEqual(["/transactions/phoenix/onboard", "/transactions/phoenix/onboard/submit"]);
    expect(state.t).toBeGreaterThanOrEqual(120_000);
  });
});
