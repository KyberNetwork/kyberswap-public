# Swap widget · Next.js

A Next.js 13 (Pages Router) app that embeds [`@kyberswap/widgets`](https://www.npmjs.com/package/@kyberswap/widgets). It has the same settings panel as the [React example](../swap-widget-react), set up for the Next.js bundler and server rendering.

## Run

```bash
pnpm install
cp .env.example .env.local   # optional: add a WalletConnect project id
pnpm dev
```

Open `http://localhost:3000`.

`NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` enables WalletConnect. Get one at [cloud.reown.com](https://cloud.reown.com). Without it, only browser-extension wallets are offered.

## Files

| File | Purpose |
|---|---|
| `pages/index.tsx` | The whole example: settings state, the controls panel and `<Widget>` |
| `pages/_app.tsx` | App shell with `<Head>` and the global CSS import |
| `pages/_document.tsx` | Document shell with favicon, Google Fonts and an inline script that sets the `dark` class before React hydrates |
| `styles/globals.css` | Tailwind directives and base styles |
| `next.config.js` | `styledComponents: true`, needed for the widget's styles under SSR |

## How it works

- **Render the widget on the client only.** The widget reads `localStorage` and fetches token data when it mounts, which causes a hydration mismatch under SSR. Import it with `ssr: false`:
  ```tsx
  const Widget = dynamic(() => import('@kyberswap/widgets').then(m => m.Widget), {
    ssr: false,
  })
  ```
  The rest of the page is still server-rendered.
- **Wallet**: `init()` from `@web3-onboard/react` runs once at module level. The widget receives the connected address through `connectedAccount`.
- **`onSubmitTx`**: builds a fresh `ethers.providers.Web3Provider` on each call, so the signer always matches the current wallet.
- **`client`**: identifies your integration to KyberSwap. Replace `widget-nextjs-demo` with your own id.
- **Switch network**: the widget's "Switch network" button calls `useSetChain()` from web3-onboard.

## Build

```bash
pnpm build
pnpm start
```

The page is statically optimized, so the build can be deployed to Vercel, Netlify or any host that serves Next.js builds.
