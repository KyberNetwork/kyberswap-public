import { useAccount, useConnect, useDisconnect } from 'wagmi'

const shorten = (address: string) => `${address.slice(0, 6)}…${address.slice(-4)}`

export function ConnectWallet() {
  const { address, isConnected } = useAccount()
  const { connect, connectors, isPending } = useConnect()
  const { disconnect } = useDisconnect()

  if (isConnected && address) {
    return (
      <button className="button secondary" onClick={() => disconnect()}>
        {shorten(address)} · Disconnect
      </button>
    )
  }

  return (
    <div className="connectors">
      {connectors.map(connector => (
        <button
          key={connector.uid}
          className="button"
          disabled={isPending}
          onClick={() => connect({ connector })}
        >
          {connector.name}
        </button>
      ))}
    </div>
  )
}

/** Connects with the first available connector; used by the widgets' "Connect wallet" button. */
export function useConnectFirstWallet() {
  const { connect, connectors } = useConnect()
  return () => {
    if (connectors[0]) connect({ connector: connectors[0] })
  }
}
