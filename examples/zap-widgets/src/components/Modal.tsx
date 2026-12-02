import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

/** Renders the widget above the page; clicking the backdrop closes it. */
export function Modal({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.getElementById('modal-root')!,
  )
}
