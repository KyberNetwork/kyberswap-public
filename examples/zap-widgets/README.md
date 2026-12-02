# Zap widgets · React (Vite)

A React 18 + Vite app that embeds the three KyberSwap zap widgets and connects a wallet with [wagmi](https://wagmi.sh):

| Tab | Package | What it does |
|---|---|---|
| Zap in | [`@kyberswap/liquidity-widgets`](https://www.npmjs.com/package/@kyberswap/liquidity-widgets) | Add liquidity to a pool from any token, as a new position or into an existing one |
| Zap migration | [`@kyberswap/zap-migration-widgets`](https://www.npmjs.com/package/@kyberswap/zap-migration-widgets) | Move a position to another pool in one transaction |
| Pancake zap in | [`@kyberswap/pancake-liquidity-widgets`](https://www.npmjs.com/package/@kyberswap/pancake-liquidity-widgets) | Zap in styled for PancakeSwap V3 and Infinity CL pools |

Each tab has a small form for the widget's inputs (chain, pool, position, protocol) and opens the widget in a modal.

## Run

```bash
pnpm install
cp .env.example .env.local   # optional: add a WalletConnect project id
pnpm dev
```

Open the URL Vite prints (usually `http://localhost:5173`). Add `?zap=zap-in`, `?zap=zap-migration` or `?zap=pancake-zap-in` to open a tab directly.

`VITE_WALLETCONNECT_PROJECT_ID` enables WalletConnect. Get one at [cloud.reown.com](https://cloud.reown.com). Without it, only browser-extension wallets are offered.

## Files

| File | Purpose |
|---|---|
| `src/examples/ZapIn.tsx` | `@kyberswap/liquidity-widgets` |
| `src/examples/ZapMigration.tsx` | `@kyberswap/zap-migration-widgets` |
| `src/examples/PancakeZapIn.tsx` | `@kyberswap/pancake-liquidity-widgets` |
| `src/sendTransaction.ts` | Sends the transaction a widget builds and returns its hash |
| `src/wagmi.ts` | Chains and wallet connectors |
| `src/polyfills.ts` | Sets the `Buffer` global the Pancake widget needs |
| `src/components/` | Connect button, modal and form field used by the examples |

Each file in `src/examples/` stands on its own: copy the one you need together with `sendTransaction.ts`.

## How it works

- **Styles**: every widget ships its CSS separately. Import `@kyberswap/<package>/dist/style.css` once.
- **`Buffer` polyfill**: the Pancake widget's dependencies need the Node `Buffer` global. Add the [`buffer`](https://www.npmjs.com/package/buffer) package and import `src/polyfills.ts` first in your entry file.
- **Wallet**: the zap in and zap migration widgets don't talk to the wallet. They receive `connectedAccount` (`address` and `chainId`) and call back when they need something:
  - `onConnectWallet`: open your connect flow.
  - `onSwitchChain`: switch the wallet to the pool's chain.
  - `onSubmitTx`: send the transaction the widget built and resolve with its hash. See `src/sendTransaction.ts`.
- **Pancake zap in** takes a viem `walletClient`, `account` and `networkChainId` and sends the transaction itself. The host app keeps the list of deposit tokens: `initDepositTokens` and `initAmounts` are comma-separated lists in the same order, updated through `onAddTokens`, `onRemoveToken` and `onAmountChange`. `useDepositTokens()` in `PancakeZapIn.tsx` shows one way to do it.
- **Position id**: leave it empty to open a new position, or set it to add to an existing one. For zap migration, the target position id is optional in the same way.
- **`source` / `client`**: identifies your integration to KyberSwap. Replace `zap-widget-example` with your own name.

## Build

```bash
pnpm build
```

The output in `dist/` is static and can be served from any static host.
