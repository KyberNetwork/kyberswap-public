import type { WalletClient } from 'viem'

export interface WidgetTxData {
  from: string
  to: string
  value: string
  data: string
}

/**
 * Sends the transaction a widget built and returns its hash. Every widget
 * expects `onSubmitTx` to resolve with the hash once the wallet has sent it.
 */
export async function sendWidgetTransaction(walletClient: WalletClient | undefined, tx: WidgetTxData) {
  if (!walletClient) throw new Error('Connect a wallet first')
  return walletClient.sendTransaction({
    account: tx.from as `0x${string}`,
    chain: walletClient.chain,
    to: tx.to as `0x${string}`,
    data: tx.data as `0x${string}`,
    value: BigInt(tx.value),
  })
}
