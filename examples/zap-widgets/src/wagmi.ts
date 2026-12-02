import { createConfig, http } from 'wagmi'
import { arbitrum, avalanche, base, bsc, linea, mainnet, optimism, polygon, scroll } from 'wagmi/chains'
import { injected, walletConnect } from 'wagmi/connectors'
import { defineChain } from 'viem'

// Robinhood Chain is not in wagmi/chains, so it is defined here.
const robinhood = defineChain({
  id: 4663,
  name: 'Robinhood',
  nativeCurrency: { decimals: 18, name: 'Ethereum', symbol: 'ETH' },
  rpcUrls: { default: { http: ['https://rpc.mainnet.chain.robinhood.com'] } },
  blockExplorers: { default: { name: 'Etherscan', url: 'https://robin.etherscan.io' } },
  contracts: { multicall3: { address: '0xcA11bde05977b3631167028862bE2a173976CA11', blockCreated: 1 } },
})

// Get a project id at https://cloud.reown.com and put it in `.env.local`.
// Without one, only browser-extension wallets are offered.
const walletConnectProjectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID

const chains = [mainnet, bsc, base, arbitrum, polygon, optimism, avalanche, linea, scroll, robinhood] as const

export const wagmiConfig = createConfig({
  chains,
  connectors: [injected(), ...(walletConnectProjectId ? [walletConnect({ projectId: walletConnectProjectId })] : [])],
  transports: Object.fromEntries(chains.map(chain => [chain.id, http()])) as Record<
    (typeof chains)[number]['id'],
    ReturnType<typeof http>
  >,
})
