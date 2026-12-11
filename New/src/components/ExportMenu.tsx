import { memo, useEffect, useRef, useState, type RefObject } from 'react'
import { ChevronDown, Download, FileText, ImagePlus, Layers3 } from 'lucide-react'

export type ExportKind = 'cdr' | 'pdf' | 'dxf' | 'svg' | 'flatPng' | 'json' | 'plan' | 'png'
export type ExportHandlers = Record<ExportKind, () => void | Promise<void>>

const ITEMS: Array<[ExportKind, typeof FileText, string]> = [
  ['cdr', Layers3, 'CorelDRAW, fully editable (.cdr / package)'],
  ['pdf', FileText, 'Print-proof PDF (300 dpi + vector die lines)'],
  ['dxf', FileText, 'AutoCAD / Laser Die (.dxf)'],
  ['svg', Layers3, 'Editable vector SVG (live text, layers)'],
  ['flatPng', ImagePlus, 'Full 2D design image (300 dpi .png)'],
  ['json', FileText, 'Editable project backup (.json)'],
  ['plan', FileText, 'Product plan (.txt)'],
  ['png', ImagePlus, '3D render screenshot (.png)'],
]

/** Export dropdown with its own open state, so toggling it never re-renders the Studio. */
export const ExportMenu = memo(function ExportMenu({ handlers }: { handlers: RefObject<ExportHandlers | null> }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const away = (event: PointerEvent) => { if (!box.current?.contains(event.target as Node)) setOpen(false) }
    const esc = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }, [open])
  return (
    <div className="download-container" ref={box}>
      <button className="button button-outline" onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu">
        <Download size={16} /> Export <ChevronDown size={15} />
      </button>
      {open && (
        <div className="download-menu" role="menu">
          {ITEMS.map(([kind, Icon, label]) => (
            <button key={kind} role="menuitem" onClick={() => { setOpen(false); void handlers.current?.[kind]() }}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
})
