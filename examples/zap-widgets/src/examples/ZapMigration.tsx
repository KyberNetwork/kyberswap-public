import { useState } from 'react'
import { ChainId, Dex, ZapMigration as ZapMigrationWidget } from '@kyberswap/zap-migration-widgets'
import '@kyberswap/zap-migration-widgets/dist/style.css'
import { useAccount, useChainId, useSwitchChain, useWalletClient } from 'wagmi'

import { useConnectFirstWallet } from '../components/ConnectWallet'
import { Field, enumOptions } from '../components/Field'
import { Modal } from '../components/Modal'
import { sendWidgetTransaction } from '../sendTransaction'

const DEXES = enumOptions(Dex as unknown as Record<string, string | number>)

interface Side {
  dex: Dex
  poolId: string
  positionId: string
}

function SideFields({ id, title, value, onChange }: { id: string; title: string; value: Side; onChange: (side: Side) => void }) {
  return (
    <fieldset className="side">
      <legend>{title}</legend>
      <Field label="Protocol" htmlFor={`${id}-dex`}>
        <select id={`${id}-dex`} value={value.dex} onChange={e => onChange({ ...value, dex: Number(e.target.value) })}>
          {DEXES.map(option => (
            <option key={option.value} value={option.value}>
              {option.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Pool address" htmlFor={`${id}-pool`}>
        <input id={`${id}-pool`} value={value.poolId} onChange={e => onChange({ ...value, poolId: e.target.value })} />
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
  const [from, setFrom] = useState<Side>({ dex: Dex.DEX_UNISWAPV3, poolId: '', positionId: '' })
  const [to, setTo] = useState<Side>({ dex: Dex.DEX_UNISWAPV3, poolId: '', positionId: '' })

  const ready = chainId && from.poolId && from.positionId && to.poolId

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
            chainId={Number(chainId) as ChainId}
            from={{ dex: from.dex, poolId: from.poolId, positionId: from.positionId }}
            to={{ dex: to.dex, poolId: to.poolId, positionId: to.positionId || undefined }}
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
