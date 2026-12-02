import { useState } from 'react'
import { LiquidityWidget, PoolType } from '@kyberswap/pancake-liquidity-widgets'
import '@kyberswap/pancake-liquidity-widgets/dist/style.css'
import { useAccount, useChainId, useWalletClient } from 'wagmi'

import { useConnectFirstWallet } from '../components/ConnectWallet'
import { Field, enumOptions } from '../components/Field'
import { Modal } from '../components/Modal'

const POOL_TYPES = enumOptions(PoolType as unknown as Record<string, string | number>)

const PRESETS = [
  {
    label: 'BSC · Infinity CL',
    chainId: 56,
    poolAddress: '0x752e76950f6167b8dbb0495b957d264d61724dfa26e3dd6fad1ba820862ce9cf',
    poolType: PoolType.DEX_PANCAKE_INFINITY_CL,
  },
  {
    label: 'Robinhood · Infinity CL',
    chainId: 4663,
    poolAddress: '0xaa254ce70f5e07a9c8c27a579e1d1c43f962cd0b38c91bac2a4c2db28aca1daf',
    poolType: PoolType.DEX_PANCAKE_INFINITY_CL,
  },
]

/**
 * The Pancake widget leaves the list of deposit tokens to the host app:
 * `initDepositTokens` and `initAmounts` are comma-separated lists kept in the
 * same order, and the widget reports changes through the callbacks below.
 */
function useDepositTokens() {
  const [tokens, setTokens] = useState<string[]>([])
  const [amounts, setAmounts] = useState<string[]>([])

  const add = (addresses: string) => {
    const added = addresses.split(',').filter(Boolean)
    setTokens(current => [...current, ...added])
    setAmounts(current => [...current, ...added.map(() => '')])
  }

  const remove = (address: string) => {
    const index = tokens.findIndex(t => t.toLowerCase() === address.toLowerCase())
    if (index === -1) return
    setTokens(current => current.filter((_, i) => i !== index))
    setAmounts(current => current.filter((_, i) => i !== index))
  }

  const changeAmount = (address: string, amount: string) => {
    const index = tokens.findIndex(t => t.toLowerCase() === address.toLowerCase())
    if (index === -1) return
    setAmounts(current => current.map((value, i) => (i === index ? amount : value)))
  }

  const reset = () => {
    setTokens([])
    setAmounts([])
  }

  return { tokens: tokens.join(','), amounts: amounts.join(','), add, remove, changeAmount, reset }
}

export default function PancakeZapIn() {
  const { address, chainId: walletChainId } = useAccount()
  const defaultChainId = useChainId()
  const { data: walletClient } = useWalletClient()
  const connectWallet = useConnectFirstWallet()
  const deposit = useDepositTokens()

  const [open, setOpen] = useState(false)
  const [chainId, setChainId] = useState(String(PRESETS[0].chainId))
  const [poolAddress, setPoolAddress] = useState(PRESETS[0].poolAddress)
  const [positionId, setPositionId] = useState('')
  const [poolType, setPoolType] = useState<PoolType>(PRESETS[0].poolType)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setChainId(String(preset.chainId))
    setPoolAddress(preset.poolAddress)
    setPoolType(preset.poolType)
    setPositionId('')
    deposit.reset()
  }

  return (
    <section className="card">
      <h2>Pancake zap in</h2>
      <p className="hint">The liquidity widget styled for PancakeSwap pools (V3 and Infinity CL).</p>

      <div className="presets">
        {PRESETS.map(preset => (
          <button
            key={preset.poolAddress}
            className="button secondary"
            aria-pressed={preset.poolAddress === poolAddress}
            onClick={() => applyPreset(preset)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid">
        <Field label="Chain id" htmlFor="pancake-chain">
          <input id="pancake-chain" value={chainId} onChange={e => setChainId(e.target.value)} />
        </Field>
        <Field label="Position id (optional)" htmlFor="pancake-position">
          <input id="pancake-position" value={positionId} onChange={e => setPositionId(e.target.value)} />
        </Field>
      </div>
      <Field label="Pool address" htmlFor="pancake-pool">
        <input id="pancake-pool" value={poolAddress} onChange={e => setPoolAddress(e.target.value)} />
      </Field>
      <div className="grid">
        <Field label="Protocol" htmlFor="pancake-protocol">
          <select id="pancake-protocol" value={poolType} onChange={e => setPoolType(Number(e.target.value))}>
            {POOL_TYPES.map(option => (
              <option key={option.value} value={option.value}>
                {option.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Theme" htmlFor="pancake-theme">
          <select id="pancake-theme" value={theme} onChange={e => setTheme(e.target.value as 'dark' | 'light')}>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </Field>
      </div>

      <button className="button primary" disabled={!chainId || !poolAddress} onClick={() => setOpen(true)}>
        Open widget
      </button>

      {open && (
        <Modal onClose={() => setOpen(false)}>
          <LiquidityWidget
            theme={theme}
            chainId={Number(chainId)}
            poolAddress={poolAddress}
            positionId={positionId || undefined}
            poolType={poolType}
            walletClient={walletClient}
            account={address}
            networkChainId={walletChainId ?? defaultChainId}
            // Identifies your integration to KyberSwap. Use your own source name.
            source="zap-widget-example"
            initDepositTokens={deposit.tokens}
            initAmounts={deposit.amounts}
            onAddTokens={deposit.add}
            onRemoveToken={deposit.remove}
            onAmountChange={deposit.changeAmount}
            onOpenTokenSelectModal={() => undefined}
            onConnectWallet={connectWallet}
            onDismiss={() => setOpen(false)}
          />
        </Modal>
      )}
    </section>
  )
}
