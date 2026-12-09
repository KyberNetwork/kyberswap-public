import { useState } from 'react'
import { ChainId, PoolType, ZapMigration as ZapMigrationWidget } from '@kyberswap/zap-migration-widgets'
import '@kyberswap/zap-migration-widgets/dist/style.css'
import { useAccount, useChainId, useSwitchChain, useWalletClient } from 'wagmi'

import { useConnectFirstWallet } from '../components/ConnectWallet'
import { Field, enumOptions } from '../components/Field'
import { Modal } from '../components/Modal'
import { sendWidgetTransaction } from '../sendTransaction'

const POOL_TYPES = enumOptions(PoolType)

interface Side {
  poolType: number
  poolAddress: string
  positionId: string
}

function SideFields({ id, title, value, onChange }: { id: string; title: string; value: Side; onChange: (side: Side) => void }) {
  return (
    <fieldset className="side">
      <legend>{title}</legend>
      <Field label="Protocol" htmlFor={`${id}-protocol`}>
        <select
          id={`${id}-protocol`}
          value={value.poolType}
          onChange={e => onChange({ ...value, poolType: Number(e.target.value) })}
        >
          {POOL_TYPES.map(option => (
            <option key={option.value} value={option.value}>
              {option.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Pool address" htmlFor={`${id}-pool`}>
        <input
          id={`${id}-pool`}
          value={value.poolAddress}
          onChange={e => onChange({ ...value, poolAddress: e.target.value })}
        />
      </Field>
      <Field label="Position id" htmlFor={`${id}-position`}>
        <input
          id={`${id}-position`}
          value={value.positionId}
          onChange={e => onChange({ ...value, positionId: e.target.value })}
        />
      </Field>
    </fieldset>
  )
}

export default function ZapMigration() {
  const { address, chainId: walletChainId } = useAccount()
  const defaultChainId = useChainId()
  const { data: walletClient } = useWalletClient()
  const { switchChain } = useSwitchChain()
  const connectWallet = useConnectFirstWallet()

  const [open, setOpen] = useState(false)
  const [chainId, setChainId] = useState(String(ChainId.Ethereum))
  const [from, setFrom] = useState<Side>({ poolType: PoolType.DEX_UNISWAPV3, poolAddress: '', positionId: '' })
  const [to, setTo] = useState<Side>({ poolType: PoolType.DEX_UNISWAPV3, poolAddress: '', positionId: '' })

  const ready = chainId && from.poolAddress && from.positionId && to.poolAddress

  return (
    <section className="card">
      <h2>Zap migration</h2>
      <p className="hint">
        Move liquidity from one position to another pool in a single transaction. Leave the target position id empty
        to open a new position.
      </p>

      <Field label="Chain id" htmlFor="migration-chain">
        <input id="migration-chain" value={chainId} onChange={e => setChainId(e.target.value)} />
      </Field>
      <div className="grid">
        <SideFields id="migration-from" title="From" value={from} onChange={setFrom} />
        <SideFields id="migration-to" title="To" value={to} onChange={setTo} />
      </div>

      <button className="button primary" disabled={!ready} onClick={() => setOpen(true)}>
        Open widget
      </button>

      {open && (
        <Modal onClose={() => setOpen(false)}>
          <ZapMigrationWidget
            chainId={Number(chainId)}
            from={{ poolType: from.poolType, poolAddress: from.poolAddress, positionId: from.positionId }}
            to={{ poolType: to.poolType, poolAddress: to.poolAddress, positionId: to.positionId || undefined }}
            // Identifies your integration to KyberSwap. Use your own client id.
            client="zap-widget-example"
            connectedAccount={{ address, chainId: walletChainId ?? defaultChainId }}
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
