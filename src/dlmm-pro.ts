import type { ProPool } from "./schemas";

/** Tick `t` has a raw price of 1.0001^t: token Y base units per token X base unit. */
const TICK_BASE = 1.0001;
export const DLMM_PRO_MIN_TICK = -443_636;
export const DLMM_PRO_MAX_TICK = 443_636;

type ProPricing = Pick<ProPool, "tokenX" | "tokenY" | "tickSpacing" | "sqrtPrice">;

const uiScale = (pool: ProPricing) => 10 ** (pool.tokenX.decimals - pool.tokenY.decimals);

/** The pool's current price, token Y per token X. */
export function proPrice(pool: ProPricing): number {
  const root = Number(pool.sqrtPrice) / 2 ** 64;
  return root * root * uiScale(pool);
}

/** The price at `tick`, token Y per token X. */
export const proTickPrice = (pool: ProPricing, tick: number): number => TICK_BASE ** tick * uiScale(pool);

/** The tick on the pool's spacing at or below (`floor`) or at or above (`ceil`) `price`, token Y per token X. */
export function proTickForPrice(pool: ProPricing, price: number, round: "floor" | "ceil" = "floor"): number {
  if (!(price > 0) || !Number.isFinite(price)) throw new Error("Price must be a positive number");
  const exact = Math.log(price / uiScale(pool)) / Math.log(TICK_BASE) / pool.tickSpacing;
  // Float logs land a price already on the grid at 4.9999999; keep it on its own tick.
  const nearest = Math.round(exact);
  const steps = Math.abs(exact - nearest) < 1e-6 ? nearest : round === "floor" ? Math.floor(exact) : Math.ceil(exact);
  return Math.min(DLMM_PRO_MAX_TICK, Math.max(DLMM_PRO_MIN_TICK, steps * pool.tickSpacing));
}

/**
 * The smallest `[lower, upper)` tick range on the pool's spacing that covers `minPrice..maxPrice` (token Y per
 * token X), with `weight`, ready for `dlmm-pro/open`.
 */
export function proRangeForPrices(pool: ProPricing, minPrice: number, maxPrice: number, weight = 255): { lower: number; upper: number; weight: number } {
  if (minPrice >= maxPrice) throw new Error("Min price must be below max price");
  const lower = proTickForPrice(pool, minPrice, "floor");
  const upper = Math.max(proTickForPrice(pool, maxPrice, "ceil"), lower + pool.tickSpacing);
  return { lower, upper, weight };
}
