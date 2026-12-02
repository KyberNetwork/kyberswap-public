import { useState } from 'react'

import { ConnectWallet } from './components/ConnectWallet'
import PancakeZapIn from './examples/PancakeZapIn'
import ZapIn from './examples/ZapIn'
import ZapMigration from './examples/ZapMigration'

const TABS = [
  { id: 'zap-in', label: 'Zap in', Component: ZapIn },
  { id: 'zap-migration', label: 'Zap migration', Component: ZapMigration },
  { id: 'pancake-zap-in', label: 'Pancake zap in', Component: PancakeZapIn },
] as const

type TabId = (typeof TABS)[number]['id']

const initialTab = (): TabId => {
  const fromUrl = new URLSearchParams(window.location.search).get('zap')
  return TABS.find(tab => tab.id === fromUrl)?.id ?? 'zap-in'
}

export default function App() {
  const [tab, setTab] = useState<TabId>(initialTab)
  const Active = TABS.find(t => t.id === tab)!.Component

  const selectTab = (id: TabId) => {
    setTab(id)
    window.history.replaceState({}, '', `?zap=${id}`)
  }

  return (
    <>
      <header className="header">
        <div className="brand">
          <img src="/favicon.png" alt="" width={28} height={28} />
          <span>KyberSwap Zap Widgets</span>
        </div>
        <ConnectWallet />
      </header>

      <main className="main">
        <nav className="tabs" role="tablist">
          {TABS.map(t => (
            <button
              key={t.id}
              role="tab"
              aria-selected={t.id === tab}
              className="tab"
              onClick={() => selectTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <Active />
      </main>
    </>
  )
}
