import { useState } from 'react'
import { LiquidityWidget, PoolType } from '@kyberswap/liquidity-widgets'
import '@kyberswap/liquidity-widgets/dist/style.css'
import { useAccount, useChainId, useSwitchChain, useWalletClient } from 'wagmi'

import { useConnectFirstWallet } from '../components/ConnectWallet'
import { Field, enumOptions } from '../components/Field'
import { Modal } from '../components/Modal'
import { sendWidgetTransaction } from '../sendTransaction'

const POOL_TYPES = enumOptions(PoolType)

export default function ZapIn() {
  const { address, chainId: walletChainId } = useAccount()
  const defaultChainId = useChainId()
  const { data: walletClient } = useWalletClient()
  const { switchChain } = useSwitchChain()
  const connectWallet = useConnectFirstWallet()

  const [open, setOpen] = useState(false)
  const [chainId, setChainId] = useState('56')
  const [poolAddress, setPoolAddress] = useState('0x752e76950f6167b8dbb0495b957d264d61724dfa26e3dd6fad1ba820862ce9cf')
  const [positionId, setPositionId] = useState('')
  const [poolType, setPoolType] = useState<number>(PoolType.DEX_PANCAKE_INFINITY_CL)

  return (
    <section className="card">
      <h2>Zap in</h2>
      <p className="hint">
        Add liquidity to any supported pool from any token. Leave the position id empty to open a new position, or
        fill it in to add to an existing one.
      </p>

      <div className="grid">
        <Field label="Chain id" htmlFor="zap-in-chain">
          <input id="zap-in-chain" value={chainId} onChange={e => setChainId(e.target.value)} />
        </Field>
        <Field label="Position id (optional)" htmlFor="zap-in-position">
          <input id="zap-in-position" value={positionId} onChange={e => setPositionId(e.target.value)} />
        </Field>
      </div>
      <Field label="Pool address" htmlFor="zap-in-pool">
        <input id="zap-in-pool" value={poolAddress} onChange={e => setPoolAddress(e.target.value)} />
      </Field>
      <Field label="Protocol" htmlFor="zap-in-protocol">
        <select id="zap-in-protocol" value={poolType} onChange={e => setPoolType(Number(e.target.value))}>
          {POOL_TYPES.map(option => (
            <option key={option.value} value={option.value}>
              {option.name}
            </option>
          ))}
        </select>
      </Field>

      <button className="button primary" disabled={!chainId || !poolAddress} onClick={() => setOpen(true)}>
        Open widget
      </button>

      {open && (
        <Modal onClose={() => setOpen(false)}>
          <LiquidityWidget
            chainId={Number(chainId)}
            poolAddress={poolAddress}
            positionId={positionId || undefined}
            poolType={poolType}
            connectedAccount={{ address, chainId: walletChainId ?? defaultChainId }}
            // Identifies your integration to KyberSwap. Use your own source name.
            source="zap-widget-example"
            onClose={() => setOpen(false)}
            onConnectWallet={connectWallet}
            onSwitchChain={() => switchChain({ chainId: Number(chainId) })}
            onSubmitTx={tx => sendWidgetTransaction(walletClient, tx)}
          />
        </Modal>
      )}
    </section>
  )
}
