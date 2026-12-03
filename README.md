# @hedginxyz/sdk

TypeScript client for the Hedge Vault manager bot API (V1). It turns the API's
build → sign → send → confirm sequence into one call, and refuses to sign any server-built
transaction that could move funds out of the manager wallet.

The API still builds every transaction. The SDK only calls it, checks what comes back, signs
locally, and tracks the result. The manager key never leaves your process.

## Install

```sh
yarn add @hedginxyz/sdk @solana/web3.js
# or
npm install @hedginxyz/sdk @solana/web3.js
```

Node 18 or later.

`@solana/web3.js` is a peer dependency, so the SDK and your code share one copy of
`Keypair`, `PublicKey`, and `VersionedTransaction`.

The client sends `User-Agent: hedginxyz-sdk/<version>`. When the API reports a newer release,
each client prints one `console.warn` with the upgrade command. Nothing updates on its own.

## Use

```ts
import { createHedgeClient, keypairFromFile, keypairSigner } from "@hedginxyz/sdk";

const hedge = createHedgeClient({ apiKey: process.env.HEDGE_API_KEY! });
const signer = keypairSigner(keypairFromFile("/secure/path/manager.json"));

const [vault] = await hedge.listVaults();
const holdings = await hedge.getHoldings(vault.address);

const outcome = await hedge.execute(
  {
    action: "jupiter/swap",
    vault: vault.address,
    sourceMint: holdings.depositToken.mint,
    destinationMint: "So11111111111111111111111111111111111111112",
    amount: "1000000", // base units: 1 USDC
    slippageBps: 50,
  },
  signer,
  { onProgress: (p) => console.log(p) },
);
```

`outcome.kind` is one of:

| Kind | Meaning | What to do |
| --- | --- | --- |
| `confirmed` | Every transaction landed. | Done. |
| `refused` | The API built a transaction the SDK will not sign. Nothing was sent. | Report it; do not bypass. |
| `failed` | The API rejected the request, or a transaction failed on chain. `code` and `message` say why. | Earlier transactions in a batch may have landed; read state before retrying. |
| `unresolved` | Sent, but the result is unknown after 120 s. `pending` lists the signatures. | Check an explorer. Do not resend blindly. |

## Reads

Every read needs the `read` scope and returns the `data` of the API's `{ vault, data }` body,
parsed against the schemas in `src/schemas.ts`. Amounts are base-unit strings.

`getVault()` may omit `unmanagedHoldings`. Check for `undefined` before reading the
array: absent means these holdings are unknown, while `[]` means none were reported.

| Method | Route | Returns |
| --- | --- | --- |
| `listVaults()` | `GET /vaults` | Vaults this key manages. |
| `getVault(vault)` | `GET /vaults/{vault}` | Fees, limits, pending requests, pause flags, NAV epoch. |
| `getHoldings(vault)` | `GET /vaults/{vault}/holdings` | Token balances and their value. |
| `getStrategies(vault)` | `GET /vaults/{vault}/strategies` | Open Jupiter, DLMM position, DLMM limit order, and Phoenix strategies. DLMM positions carry inclusive `lowerBinId`/`upperBinId`, `activeBinId`, and per-bin `bins` on current servers. A strategy type newer than this SDK comes back as `unreadable` with the type in `protocol`. |
| `getNavHistory(vault, limit?)` | `GET /vaults/{vault}/nav?limit=` | Posted NAVs, oldest first. The API defaults to 200. |
| `getRequests(vault)` | `GET /vaults/{vault}/requests` | Queued deposits and withdrawals. |
| `getStrategyHistory(vault)` | `GET /vaults/{vault}/strategy-history` | Closed strategies and their per-mint cash flows. |
| `getPhoenix(vault)` | `GET /vaults/{vault}/phoenix` | Phoenix onboarding status, markets, open orders, margin, armed TP/SL brackets (`tpSl`). |
| `listProPools(vault)` | `GET /dlmm-pro/pools?vault=` | Every DLMM Pro pool: tokens, `tickSpacing`, `tickCurrentId`, `sqrtPrice`, reserves, TVL, fees, and whether swaps, deposits or rewards are on. |
| `listProStrategies(vault)` | `GET /dlmm-pro/strategies?vault=` | The shared DLMM Pro shape library managers publish from the app: `{ id, name, levels, mine, createdAt }`. `levels` is 32 numbers 0..8 to pass as a `shape`. |
| `getDlmmPro(vault)` | `GET /vaults/{vault}/dlmm-pro` | The vault's DLMM Pro positions (per-range amounts, fees, locked liquidity, PnL) and limit orders (per-tick status, unfilled amount, proceeds). |

`getNavHistory` and `getStrategyHistory` fail with `HistoryUnavailable` (HTTP 503) when the
deployment has no history database. In `getPhoenix`, `openOrders`, `withdrawable`, and
`account` are `null` when Phoenix's own API is down.

## Depositor SDK

`HedgeVault` is for depositors. It reads vaults straight from chain through your own
`Connection` and builds deposit and withdrawal transactions locally from the program IDL. It
needs no API key. Its one Hedgin call reads which vaults hedgin.xyz lists: only those show in
`getAll` and take deposits, so test and hidden vaults stay out of your app. Like Meteora's DLMM
SDK, every action returns an unsigned `Transaction`; you sign and send it.

```ts
import { Connection, Keypair, PublicKey, sendAndConfirmTransaction } from "@solana/web3.js";
import { BN } from "@coral-xyz/anchor";
import { HedgeVault } from "@hedginxyz/sdk";

const connection = new Connection(process.env.RPC_URL!);
const user = Keypair.fromSecretKey(/* your signer bytes */);

const vaults = await HedgeVault.getAll(connection);
const vault = await HedgeVault.create(connection, new PublicKey(vaults[0].address));

// Deposit 5 USDC (6 decimals): amounts are BN in base units.
const tx = await vault.deposit({ user: user.publicKey, amount: new BN(5_000_000) });
const signature = await sendAndConfirmTransaction(connection, tx, [user]);

// After the next NAV (every 4 hours) the keeper turns the deposit into shares.
const { shares, valueAtNav, depositRequest, withdrawalRequest } = await vault.getPositionByUser(user.publicKey);

// Withdraw all shares in the wallet.
await sendAndConfirmTransaction(connection, await vault.withdraw({ user: user.publicKey, shares }), [user]);
```

In a browser, send the same transaction with the wallet adapter. The SDK sets
`globalThis.Buffer` when it is missing, since Anchor's decoders need it, so no polyfill is required:
`await wallet.sendTransaction(await vault.deposit({ user: wallet.publicKey, amount }), connection)`.

### Reads

| Method | RPC calls | Returns |
| --- | --- | --- |
| `HedgeVault.getAll(connection, opt?)` | 1 `getProgramAccounts`, 1 batched mint read, 1 `GET /api/vaults/listed` | Every vault Hedgin lists as `VaultSummary[]`, sorted by id: not hidden and not in manager selection. Child vaults are left out. Throws `ApiError` 503 `ListingUnavailable` when the list cannot be read. Some RPC providers restrict `getProgramAccounts`. |
| `HedgeVault.create(connection, vault, opt?)` | 3 batched reads | A loaded vault. `vault.state` is a `VaultDetail`, the same fields as the API's `getVault` except `unmanagedHoldings`. Throws `ApiError` 404 `NotFound` for an address that is not a vault of the program. |
| `vault.refetchStates()` | 3 batched reads | Re-reads `vault.state`. |
| `vault.getPositionByUser(user)` | 1 batched read | `shares` in the wallet and their `valueAtNav` (deposit-mint base units), plus the open `depositRequest` (`amount`) and `withdrawalRequest` (`shares`), or null. Each request has `state` (`pending`, `resolvable`, `frozen`), `cancellable`, `awaitingApproval`, `epoch` and `createdTs`. Shares escrowed by a pending withdrawal are in `withdrawalRequest.shares`, not `shares`. |

`opt` takes `programId` (a non-production deployment), `jupiterApiKey` (token symbols from
`api.jup.ag` instead of `lite-api.jup.ag`), `fetch`, `maxPriorityFeeLamports`, and `baseUrl`
(the Hedgin origin the listed vaults come from, default `https://hedgin.xyz`).

### Actions

Each takes one object with `user`, the wallet that signs and pays, and returns a
`Promise<Transaction>`. Amounts are `BN` in base units: `amount` in the deposit mint's,
`shares` in the share mint's.

| Method | Params | What it does |
| --- | --- | --- |
| `deposit` | `user`, `amount` | Queues a deposit into a vault Hedgin lists. The tokens move into escrow until the next NAV. A SOL vault wraps whatever native SOL the user's wSOL account is short by, in the same transaction. Any other vault throws `ApiError` 403 `VaultNotListed`, and an unreadable list throws 503 `ListingUnavailable`, both before simulating. The vault's own manager may deposit regardless. Withdrawals and cancels work on every vault, so nobody is locked in. |
| `cancelDeposit` | `user` | Refunds the open deposit while it is still pending. |
| `withdraw` | `user`, `shares` | Queues a withdrawal. The shares move into escrow until the next NAV. |
| `cancelWithdrawal` | `user` | Returns the escrowed shares while the withdrawal is still pending. |

There is no resolve method. After each NAV the keeper settles every resolvable request: a
deposit becomes shares, and a withdrawal pays out the deposit token (native SOL for a SOL
vault).

Each transaction is simulated before it is returned, so a request the program would refuse
throws `ApiError` with the program's error name, such as `DepositBelowMinimum`,
`VaultInSelection`, or `RequestNotFound` when there is no open request. A wallet short of the
deposit token or shares throws `InsufficientFunds`, and one with no SOL for the fee throws
`InsufficientSol`. The transaction
carries `recentBlockhash` and `lastValidBlockHeight`, and pays the compute the simulation used
plus 20%.

Before returning a transaction, the SDK refuses it (`UnsafeTransactionError`) unless it has
exactly one signer, `user`, no lookup tables, and one Hedge Vault instruction of the requested
kind for this vault, owner and amount. The priority fee must fit `maxPriorityFeeLamports`
(default 0.001 SOL; the price is the median recent fee for the vault, cut to fit). Only a SOL
deposit may add more: creating the user's own wSOL account, moving at most `amount` lamports
into it, and syncing it.

## Actions

`execute` runs every builder below, with typed bodies (`ActionRequest`). It follows batch
order (`sendConcurrently` groups, confirmation barriers) and `next` continuations
(`dlmm/extend`, `dlmm/add-range`, `dlmm/zap-out/swap`, `jupiter/sweep`) on its own.

| Action | Body besides `action` | Notes |
| --- | --- | --- |
| `jupiter/swap` | `vault, sourceMint, destinationMint, amount, slippageBps, minOutAmount?`, `maxPriceImpactBps?` | `amount` in source-mint base units. `minOutAmount` is the least `destinationMint` you accept, from the quote you approved; a fresh quote below it fails with `QuoteMoved`. Refuses a quote above this price impact in bps; the API defaults to 1000 and caps at 2000. |
| `jupiter/sweep` | `vault, mint, slippageBps`, `maxPriceImpactBps?` | One transaction: sells the vault's whole `mint` balance to the deposit mint, then closes `mint`'s Jupiter strategy. 409 while an open DLMM position or limit order uses `mint`. Refuses a quote above this price impact in bps; the API defaults to 1000 and caps at 2000. |
| `jupiter/initialize` | `vault, targetMint` | Opens the strategy needed to hold `targetMint`. |
| `dlmm/initialize` | `vault, lbPair`, and `width` or `lowerBinId` + `upperBinId` | Empty position, returned as `created.position`. `width` 1..70; `upperBinId` exclusive. |
| `dlmm/open` | `vault, lbPair, lowerBinId, upperBinId, amountX, amountY, shape, maxActiveBinSlippage`, `maxPriceImpactBps?` | `upperBinId` exclusive. Refuses a quote above this price impact in bps; the API defaults to 1000 and caps at 2000. |
| `dlmm/add` | `vault, position, amountX, amountY, shape, maxActiveBinSlippage`, optional `lowerBinId` + `upperBinId` | Range both ends inclusive, given together, inside the position; adds only to those bins. |
| `dlmm/remove` | `vault, position, bpsToRemove, cursorBinId?`, optional `lowerBinId` + `upperBinId`, zap options, `maxPriceImpactBps?` | Range as in `dlmm/add`; removes `bpsToRemove` only from those bins. With `slippageBps` it zaps: the other pool token is swapped into `outputMint` (a pool token or the deposit mint, default the deposit mint). Zap options as in `dlmm/zap-out`. Refuses a quote above this price impact in bps; the API defaults to 1000 and caps at 2000. |
| `dlmm/flip` | `vault, position, lowerBinId, upperBinId, activeBinId, maxActiveBinSlippage` | One atomic transaction: removes all of the bins (both ends inclusive) and re-adds that token there as Bid-Ask. The range must lie strictly above (token X) or below (token Y) `activeBinId`; build it with `flipRange`. Does not claim fees. |
| `dlmm/claim-fee` | `vault, position, cursorBinId?` | |
| `dlmm/zap-out` | `vault, position, slippageBps, cursorBinId?, outputMint?, minOut?, followUpMinOut?, separateSwap?`, `maxPriceImpactBps?` | `outputMint` is a pool token or the deposit mint (default). `minOut` and `followUpMinOut` are `{ inAmount, minOutAmount }` price floors for the zap swap and the follow-up into the deposit mint. `separateSwap` withdraws first and swaps in a transaction of its own. When eligible, the last transaction continues to `jupiter/sweep` for the leftover non-deposit token. Refuses a quote above this price impact in bps; the API defaults to 1000 and caps at 2000. |
| `dlmm/close` | `vault, position` | Removes everything, claims fees, closes the strategy. |
| `dlmm/limit-order/place` | `vault, lbPair, side, bins` | `side` `ask` sells token X in bins above the active bin, `bid` sells token Y below it. `bins` is `[{ binId, amount }]`, strictly increasing, amounts in the sold token. May build two transactions. |
| `dlmm/limit-order/cancel` | `vault, limitOrder, bins?` | Without `bins`, cancels every bin and closes the strategy, paying unfilled amounts, proceeds, and fees back to the vault. |
| `dlmm-pro/open` | `vault, pool, ranges` or `shape, lower, upper`, `amountX, amountY, slippageBps` | `ranges` is 1..45 `{ lower, upper, weight }`: ticks `[lower, upper)` on the pool's `tickSpacing`, weight 1..255; build one with `proRangeForPrices`. Or send `shape` (`"spot"`, `"curve"`, `"bidask"`, `"wave"`, or 32 saved levels) over ticks `lower`..`upper`, and the server builds the ranges as the app does, clipped to the side the amounts fund. The deposit splits across ranges by weight, from up to `amountX` and `amountY`. `slippageBps` 0..5000. Creates missing pair-token Jupiter strategies first; may build several transactions. A confirmed outcome carries the position as `created.position`. |
| `dlmm-pro/add` | `vault, position, amountX, amountY, slippageBps` | Adds to every slot in the shape the position already holds. |
| `dlmm-pro/remove` | `vault, position, bps` | Withdraws `bps` (1..10000) of each slot's unlocked liquidity. The position stays open. |
| `dlmm-pro/claim-fee` | `vault, position` | |
| `dlmm-pro/claim-reward` | `vault, position` | Liquidity-mining rewards. 400 on a pool without rewards. |
| `dlmm-pro/close` | `vault, position` | Withdraws everything, claims, and closes the position and its strategy. Refused while liquidity is locked. |
| `dlmm-pro/limit-order/open` | `vault, pool, side, ticks` or `shape, lower, upper, amount` | `ask` sells token X on ticks above `tickCurrentId`, `bid` sells token Y at or below it. `ticks` is 1..25 `[{ tick, amount }]`, strictly increasing, on the pool's `tickSpacing`, amounts in the sold token. Or send a `shape` over `lower`..`upper` and a total `amount`, split across up to 25 ticks by level. A confirmed outcome carries the order as `created.limitOrder`. |
| `dlmm-pro/limit-order/cancel` | `vault, limitOrder, ticks?` | Without `ticks`, cancels every open tick and closes the order and its strategy, paying unfilled amounts, proceeds, and fees back to the vault. |
| `strategy/close` | `vault, strategy` | |
| `phoenix/initialize` | `vault` | Then call `onboardPhoenix`. |
| `phoenix/deposit` | `vault, amount` | USDC base units. |
| `phoenix/withdraw` | `vault, amount` | USDC base units. A queued withdrawal needs `phoenix/sweep` later. |
| `phoenix/order` | `vault, symbol, side, size, reduceOnly, order, tpSl?, disarmTpSl?` | `size` is a decimal of the base asset ("0.5"). `order` is `{ type: "market", slippageBps }` (1..2000) or `{ type: "limit", price, postOnly }` (USD decimal). `tpSl` (`{ takeProfit, stopLoss }`, USD decimals or `null`) arms a bracket on the resulting position; market orders only, not reduce-only. `disarmTpSl` cancels the armed bracket, for a full close. |
| `phoenix/cancel` | `vault, symbol, orders` | `"all"`, or 1..20 `{ priceInTicks, orderSequenceNumber }` from `getPhoenix().openOrders`. |
| `phoenix/sweep` | `vault` | Unwraps a queued Phoenix withdrawal into USDC. |
| `vault/initialize` | `name, depositMint, performanceFeeBps, managementFeeBps, depositCap, minDeposit, minWithdrawalShares, approvalRequired?` | No `vault`. Needs a key not limited to specific vaults. A confirmed outcome carries the new address as `created.vault`. |
| `vault/update` | `vault` and at least one of `performanceFeeBps, managementFeeBps, depositCap, minDeposit, minWithdrawalShares, depositPaused, withdrawalPaused, approvalRequired` | `approvalRequired` makes deposits and withdrawals wait for `deposit/approve` or `withdrawal/approve`. |
| `vault/claim-fee` | `vault` | Mints the accrued manager fee shares to the manager. |
| `vault/close` | `vault` | |
| `deposit/approve` | `vault, depositor, amount` | Authority only. `amount` is the request amount you reviewed; the program refuses with `ApprovedAmountMismatch` if it changed. |
| `withdrawal/approve` | `vault, withdrawer, shares` | Authority only. `shares` as reviewed, as above. |
| `deposit/reject`, `withdrawal/reject` | `vault, depositor` or `vault, withdrawer` | Authority only. Refunds the request and closes it. |
| `escrow/create` | `vault, name, fundAmount?` | Authority only. Creates a child vault: same authority and deposit mint, no depositors. `fundAmount` (deposit-mint base units) funds it in the same transaction. A confirmed outcome carries the new address as `created.child`. |
| `escrow/fund`, `escrow/defund` | `vault, child, amount, mint?` | The authority or any live delegate of `vault`. Moves `amount` into or out of the child. `mint` defaults to the deposit mint; another mint must be tracked by the sending vault, and the receiving vault's Jupiter strategy is created first when missing. |
| `escrow/transfer` | `vault, source, destination, amount, mint?` | As `escrow/fund`, between any two vaults of the family: `vault` or its child vaults. |
| `escrow/close` | `vault, child, defundFirst?` | Authority only. `defundFirst` returns every token and closes the child's Jupiter strategies in the same transaction. Close its LP positions, limit orders and Phoenix account first. |

### Phoenix onboarding

After `phoenix/initialize` confirms, register the vault's trader with Phoenix:

```ts
const outcome = await hedge.onboardPhoenix(vault.address, signer);
```

Phoenix must co-sign this transaction, so it cannot go through `execute`. `onboardPhoenix`
builds it, checks it with the onboarding policy below, signs it as fee payer, and submits it
to `/transactions/phoenix/onboard/submit`, where Phoenix adds its signature and sends it. It
then polls `/transactions/status` like `execute` and returns the same `Outcome`.

### Key scopes

| To do this | The key needs |
| --- | --- |
| Any read | `read` |
| Run a builder with `execute` | `send` and the action's own name, e.g. `phoenix/order` or `dlmm/flip` |
| Follow a `next` continuation | its name too: `dlmm/extend`, `dlmm/add-range`, `dlmm/zap-out/swap`, or `jupiter/sweep` |
| `onboardPhoenix` | `send` and `phoenix/onboard` |
| `vault/initialize` | `send` and `vault/initialize`, on a key not limited to specific vaults |

Helpers for user-facing input: `getToken(vault, mint)` resolves a pasted contract address to
symbol, decimals, and Jupiter verification (app PR #18); `parseUnits("1.5", decimals)` and
`formatUnits` convert amounts without floating point; `binRangeForPrices(pool, min, max)`
turns a human price range into `lowerBinId`/`upperBinId`, with the bin count and which
tokens the range can hold; `flipSide(tokenXMint, depositMint)` and `flipRange(selection, activeBinId, side)`
pick the non-deposit token and the bins of a selection that `dlmm/flip` can take.

For DLMM Pro, read a pool from `listProPools(vault)`; `proPrice(pool)` gives its current price,
`proRangeForPrices(pool, min, max, weight?)` a grid-aligned `{ lower, upper, weight }` range, and
`proTickForPrice(pool, price, "floor" | "ceil")` / `proTickPrice(pool, tick)` convert single ticks for limit
orders. Prices are token Y per token X.

```ts
const pool = (await hedge.listProPools(vault)).find((p) => p.address === poolAddress);
if (!pool) throw new Error("pool not found");
const price = proPrice(pool);
await hedge.execute({
  action: "dlmm-pro/open", vault, pool: pool.address, slippageBps: 100,
  ranges: [proRangeForPrices(pool, price * 0.9, price, 255), proRangeForPrices(pool, price, price * 1.1, 128)],
  amountX: "0", amountY: "25000000",
}, signer);
```

To use a shape a manager drew and published in the app, read it from `listProStrategies(vault)` and send its
`levels`. Send the levels, not the id: a republished shape keeps its id, so this keeps your position the shape
you picked.

```ts
const ladder = (await hedge.listProStrategies(vault)).find((s) => s.mine && s.name === "Ladder");
if (!ladder) throw new Error("shape not found");
const { lower, upper } = proRangeForPrices(pool, price * 0.9, price * 1.1);
await hedge.execute({
  action: "dlmm-pro/open", vault, pool: pool.address, slippageBps: 100,
  shape: ladder.levels, lower, upper, amountX: "1000000000", amountY: "25000000",
}, signer);
```

DLMM Pro's own delegate is not available through the API: a `delegate` field is refused.

To open a position, read the pool first with `getPool(vault, lbPair)` and choose
`lowerBinId` and an exclusive `upperBinId` around its `activeBinId` (requires the app's
`GET /dlmm/pools/{lbPair}` route, app PR #17).

Pass `maxPriceImpactBps` to `createHedgeClient` to refuse a Jupiter quote above that price impact on every swap-capable action (`jupiter/swap`, `jupiter/sweep`, `dlmm/open`, `dlmm/remove`, `dlmm/zap-out`, and the `dlmm/zap-out/swap` continuation); the API defaults to 1000 and caps at 2000. A value on the action overrides it. Available from 0.6.0.

## Safety

Before signing, every transaction in a build must:

- be a v0 transaction paid by the signer's key;
- already carry every other required signature (for example a new DLMM position);
- call only the Hedge Vault program, ComputeBudget, Associated Token Account, Meteora DLMM, or Jupiter at the top level;
- set a priority fee (price × compute unit limit) at or below 0.001 SOL (`maxPriorityFeeLamports`), the app's automatic-fee budget; a missing limit counts as 1.4M CU.

`onboardPhoenix` uses a separate, narrower policy. The transaction must be v0, paid by the
signer's key, and call only the Phoenix program (`EtrnLzgbS7nMMy5fbD42kXiUzGg8XQzJ972Xtk1cjWih`)
at the top level, with no ComputeBudget instruction and so no priority fee. It is the only path
that signs while another signature (Phoenix's) is still missing. `execute` refuses a direct
Phoenix call and a missing co-signature as before.

The whole build is inspected before any of it is sent. After an ambiguous send, the SDK
polls the same receipt and never rebuilds, because a rebuild could execute the action twice.

`TransactionSigner` is an interface, so a hardware wallet or KMS-backed signer can replace
`keypairSigner` without other changes.

## API checker

`hedge-check-api` (or `yarn check-api` in this repo) probes a live API with `HEDGE_API_KEY`
and optional `HEDGE_API_BASE_URL`: auth, routing, validation, error-body hygiene, and every
read endpoint against the schemas this SDK parses. History reads are skipped when the
deployment has no history database, and the Phoenix read is skipped when Phoenix is down. `--build` adds one unsigned swap build
per vault; nothing is signed or sent. A failure here means the API and this SDK disagree.

## Develop

```sh
yarn install --frozen-lockfile
yarn run check && yarn test && yarn build
```

After a program change, rebuild the program repo and run `yarn sync-idl` to copy its IDL into
`src/idl/`. Never edit those files by hand.

## Release

Publishing runs in GitHub Actions (`.github/workflows/publish.yml`) through npm trusted
publishing, so no npm token is stored anywhere. To release:

```sh
npm version patch   # or minor / major; commits and tags vX.Y.Z
git push --follow-tags
```

The workflow checks that the tag matches `package.json`, then `npm publish` runs typecheck,
tests, and the build before uploading. Run `npm pack --dry-run` first to see exactly which
files ship.
