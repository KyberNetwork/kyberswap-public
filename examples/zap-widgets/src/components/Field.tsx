import type { ReactNode } from 'react'

export function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
    </div>
  )
}

/** Lists the members of a numeric TypeScript enum as `{ name, value }` pairs. */
export function enumOptions(numericEnum: Record<string, string | number>) {
  return Object.entries(numericEnum)
    .filter(([, value]) => typeof value === 'number')
    .map(([name, value]) => ({ name, value: value as number }))
}
