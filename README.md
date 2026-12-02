# KyberSwap Public

Public resources for [KyberSwap](https://kyberswap.com): examples for integrating the KyberSwap widgets, brand logos, and legal documents.

Full developer documentation lives at [docs.kyberswap.com](https://docs.kyberswap.com).

## Widgets

| Package | What it does | Example |
|---|---|---|
| [`@kyberswap/widgets`](https://www.npmjs.com/package/@kyberswap/widgets) | Swap any token at the best rate across 20+ chains | [React](examples/swap-widget-react), [Next.js](examples/swap-widget-nextjs) |
| [`@kyberswap/liquidity-widgets`](https://www.npmjs.com/package/@kyberswap/liquidity-widgets) | Add liquidity to a pool from any token (zap in) | [Zap widgets](examples/zap-widgets) |
| [`@kyberswap/pancake-liquidity-widgets`](https://www.npmjs.com/package/@kyberswap/pancake-liquidity-widgets) | Zap in for PancakeSwap V3 and Infinity CL pools | [Zap widgets](examples/zap-widgets) |
| [`@kyberswap/zap-migration-widgets`](https://www.npmjs.com/package/@kyberswap/zap-migration-widgets) | Move a liquidity position to another pool in one transaction | [Zap widgets](examples/zap-widgets) |

To embed the full KyberSwap app without installing anything, see the [iframe example](examples/iframe-embed).

## Run an example

The examples use [pnpm](https://pnpm.io).

```bash
cd examples/swap-widget-react
pnpm install
pnpm dev
```

Each example's README lists its options. Every folder also works on its own: copy it into your project and install.

## Brand

| File | Use |
|---|---|
| [`brand/kyberswap-logo.svg`](brand/kyberswap-logo.svg) | KyberSwap logo for light backgrounds |
| [`brand/kyberswap-logo-dark.svg`](brand/kyberswap-logo-dark.svg) | KyberSwap logo for dark backgrounds |
| [`brand/knc.svg`](brand/knc.svg) | KNC token logo |

## Legal

- [Terms of Use](legal/KyberSwap-Terms-of-Use-01-September-2026.pdf)
- [Privacy Policy](legal/Kyber-Privacy-Policy-20-November-2023.pdf)

## Issues

Found a problem with a widget or an example? [Open an issue](https://github.com/KyberNetwork/kyberswap-public/issues).

## License

[MIT](LICENSE)
