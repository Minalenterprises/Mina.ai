import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Terminal, X } from 'lucide-react'
import type { Design } from '../lib/types'
import { PlanEditor } from './PlanEditor'
import { CODE_PRESETS } from '../lib/code-presets'

type Props = {
  showSpecs: boolean
  showCode: boolean
  design: Design
  onChange: (updates: Partial<Design>) => void
  codeDraft: string
  onCodeDraft: (code: string) => void
  onCloseSpecs: () => void
  onCloseCode: () => void
  onSpecsDone: () => void
  onPreset: (preset: typeof CODE_PRESETS[number]) => void
  onRun: () => void
  onReset: () => void
}

/** Specifications and 3D-code slide-over drawers, memoized so chat typing and streaming never re-render them. */
export const SpecsCodeDrawers = memo(function SpecsCodeDrawers(p: Props) {
  return (
    <>
      <AnimatePresence>
        {p.showSpecs && (
          <motion.div className="specs-drawer" initial={{ opacity: 0, x: 280 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 280 }} transition={{ duration: 0.25 }}>
            <div className="specs-drawer-header">
              <h3>Edit Specifications</h3>
              <button className="icon-button" aria-label="Close specifications" onClick={p.onCloseSpecs}><X size={18} /></button>
            </div>
            <div className="specs-drawer-content">
              <PlanEditor design={p.design} onChange={p.onChange} onGenerate={p.onSpecsDone} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {p.showCode && (
          <motion.div className="code-drawer" initial={{ opacity: 0, x: 340 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 340 }} transition={{ duration: 0.25 }}>
            <div className="code-drawer-header">
              <div>
                <span className="eyebrow"><Terminal size={12} /> THREE.JS SCENE BUILDER</span>
                <h3>3D Geometry Code</h3>
              </div>
              <button className="icon-button" aria-label="Close 3D code" onClick={p.onCloseCode}><X size={18} /></button>
            </div>
            <div className="code-drawer-presets">
              <span>Quick 3D Presets:</span>
              <div className="preset-chips">
                {CODE_PRESETS.map(preset => (
                  <button key={preset.name} className="preset-chip" onClick={() => p.onPreset(preset)}>{preset.name}</button>
                ))}
              </div>
            </div>
            <div className="code-drawer-content">
              <textarea
                className="code-editor-textarea"
                value={p.codeDraft}
                onChange={e => p.onCodeDraft(e.target.value)}
                placeholder={'// Write custom Three.js code to build any 3D box or packaging structure\n// Example:\nconst { w, h, d, mainMaterial } = context;\nconst mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mainMaterial);\nmesh.position.y = h / 2;\nproduct.add(mesh);'}
                spellCheck={false}
              />
            </div>
            <div className="code-drawer-footer">
              <button className="button button-outline button-sm" onClick={p.onReset}>Reset to Standard</button>
              <button className="button button-lime button-sm" onClick={p.onRun}><Play size={14} /> Run 3D Code</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
})
