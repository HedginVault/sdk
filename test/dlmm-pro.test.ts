import { describe, expect, it } from "vitest";
import { toBuildRequest } from "../src/actions";
import { proPrice, proRangeForPrices, proTickForPrice, proTickPrice } from "../src/dlmm-pro";

const token = (decimals: number) => ({ mint: "M", symbol: "T", decimals });
// SOL/USDC: 9 and 6 decimals, so a UI price of 1 is a raw price of 1e-3.
const pool = { tokenX: token(9), tokenY: token(6), tickSpacing: 16, sqrtPrice: String(2n ** 64n) };

describe("DLMM Pro prices", () => {
  it("reads the current UI price from the Q64.64 square root", () => {
    expect(proPrice(pool)).toBe(1000);
  });

  it("round-trips a tick on the spacing grid", () => {
    for (const tick of [-69_088, -16, 0, 16, 46_048]) expect(proTickForPrice(pool, proTickPrice(pool, tick))).toBe(tick);
  });

  it("rounds an off-grid price down or up to the spacing", () => {
    const between = proTickPrice(pool, 40);
    expect(proTickForPrice(pool, between, "floor")).toBe(32);
    expect(proTickForPrice(pool, between, "ceil")).toBe(48);
  });

  it("covers a price range with the smallest grid-aligned [lower, upper)", () => {
    const range = proRangeForPrices(pool, 140, 160, 10);
    expect(Math.abs(range.lower % 16)).toBe(0);
    expect(Math.abs(range.upper % 16)).toBe(0);
    expect(proTickPrice(pool, range.lower)).toBeLessThanOrEqual(140);
    expect(proTickPrice(pool, range.upper)).toBeGreaterThanOrEqual(160);
    expect(proTickPrice(pool, range.lower + 16)).toBeGreaterThan(140);
    expect(range.weight).toBe(10);
  });

  it("gives a range inside one grid step a full step", () => {
    const at = proTickPrice(pool, 160);
    expect(proRangeForPrices(pool, at, at * 1.00001)).toEqual({ lower: 160, upper: 176, weight: 255 });
  });

  it("refuses non-positive prices and inverted ranges", () => {
    expect(() => proTickForPrice(pool, 0)).toThrow("Price must be a positive number");
    expect(() => proRangeForPrices(pool, 2, 1)).toThrow("Min price must be below max price");
  });
});

describe("DLMM Pro shapes", () => {
  it("sends a saved shape over a price range as the open and limit order body", () => {
    const { lower, upper } = proRangeForPrices(pool, 900, 1100);
    const levels = [...Array(16).fill(2), ...Array(16).fill(8)];
    const open = toBuildRequest({ action: "dlmm-pro/open", vault: "V", pool: "P", shape: levels, lower, upper, amountX: "1", amountY: "2", slippageBps: 50 });
    expect(open.body).toEqual({ vault: "V", pool: "P", shape: levels, lower, upper, amountX: "1", amountY: "2", slippageBps: 50 });
    const order = toBuildRequest({ action: "dlmm-pro/limit-order/open", vault: "V", pool: "P", side: "bid", shape: "bidask", lower, upper, amount: "100" });
    expect(order.body).toEqual({ vault: "V", pool: "P", side: "bid", shape: "bidask", lower, upper, amount: "100" });
  });
});
