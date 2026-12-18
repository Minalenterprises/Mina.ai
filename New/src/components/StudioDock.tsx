import { memo } from 'react'
import { Type, Paintbrush, Image as ImageIcon, ShoppingBag, Sliders, Code2 } from 'lucide-react'

export type DrawerKey = 'type' | 'surface' | 'artwork' | 'templates' | 'specs' | 'code'

type Props = {
  open: DrawerKey | null
  busy: boolean
  onToggle: (key: DrawerKey) => void
}

const TOOLS = [
  ['type', 'Type', Type],
  ['surface', 'Material', Paintbrush],
  ['artwork', 'Artwork', ImageIcon],
  ['templates', 'Templates', ShoppingBag],
  ['specs', 'Specs', Sliders],
  ['code', 'Code', Code2],
] as const

/** Floating tool dock of the Studio. Memoized: only re-renders when the open drawer or busy state changes. */
export const StudioDock = memo(function StudioDock({ open, busy, onToggle }: Props) {
  return (
    <nav className="sx-dock" inert={busy} aria-label="Design tools">
      {TOOLS.map(([key, label, Icon]) => (
        <button key={key} className={open === key ? 'on' : ''} onClick={() => onToggle(key)} aria-pressed={open === key}>
          <Icon size={17} strokeWidth={1.7} /><span>{label}</span>
        </button>
      ))}
    </nav>
  )
})
