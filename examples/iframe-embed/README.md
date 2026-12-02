# iframe embed

Embed the full KyberSwap swap and limit-order experience in your site with a single `<iframe>`, without installing any package. See [`index.html`](index.html) for a complete page.

```html
<iframe
  title="KyberSwap"
  src="https://kyberswap.com/partner-swap?clientId=your-client-id&chainId=1"
  allow="clipboard-read; clipboard-write; web-share"
  style="width: 100%; height: 640px; border: 0"
></iframe>
```

## URL parameters

| Parameter | Required | Description |
|---|---|---|
| `clientId` | Yes | Identifies your integration. Without it, `/partner-swap` redirects to the KyberSwap home page. |
| `chainId` | No | Chain to open on, for example `1` (Ethereum), `56` (BNB Chain), `8453` (Base). |
| `tab` | No | `swap` (default) or `limit`. |
| `inputCurrency`, `outputCurrency` | No | Token addresses to preselect. |
| `feeAmount`, `feeReceiver`, `chargeFeeBy`, `isInBps` | No | Charge your own fee on each swap. `feeReceiver` must be a valid address on the selected chain; `chargeFeeBy` is `currency_in` or `currency_out`. |

## Allowing your domain

KyberSwap only renders inside an iframe on approved domains. If the frame stays blank, the browser console shows that the page refused to be framed: contact the KyberSwap team with the domains you want to embed on.

## Try it

Open `index.html` from a local web server, for example:

```bash
pnpm dlx serve .
```
