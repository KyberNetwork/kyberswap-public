# Swap widget · React (Vite)

A React 18 + Vite app that embeds [`@kyberswap/widgets`](https://www.npmjs.com/package/@kyberswap/widgets) and connects a wallet with [web3-onboard](https://onboard.blocknative.com). A settings panel next to the widget lets you change every prop live: theme, chain, fee, route display and DEX filter.

## Run

```bash
pnpm install
cp .env.example .env.local   # optional: add a WalletConnect project id
pnpm dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

`VITE_WALLETCONNECT_PROJECT_ID` enables WalletConnect. Get one at [cloud.reown.com](https://cloud.reown.com). Without it, only browser-extension wallets are offered.

## Files

| File | Purpose |
|---|---|
| `src/App.tsx` | The whole example: settings state, the controls panel and `<Widget>` |
| `src/App.css` | Tailwind directives and base styles |
| `vite.config.ts` | Node polyfills needed by the widget's dependencies |
| `tailwind.config.ts` | Tailwind config (`darkMode: 'class'`, Work Sans) |

## How it works

- **Wallet**: `init()` from `@web3-onboard/react` runs once at module level. The widget receives the connected address through `connectedAccount`.
- **`onSubmitTx`**: builds a fresh `ethers.providers.Web3Provider` on each call, so the signer always matches the current wallet.
- **`client`**: identifies your integration to KyberSwap. Replace `widget-react-example` with your own id.
- **Widget theme**: `dark`, `light`, or `custom` (passes `undefined`, so the widget uses its built-in theme). The page's own light/dark toggle is separate.
- **Switch network**: the widget's "Switch network" button calls `useSetChain()` from web3-onboard.

## Build

```bash
pnpm build
```

The output in `dist/` is static and can be served from any static host.
