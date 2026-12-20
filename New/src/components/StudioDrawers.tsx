import { lazy, memo, Suspense, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { Design } from '../lib/types'
import { TypographyEditor } from './TypographyEditor'

const SurfaceEditor = lazy(() => import('./SurfaceEditor').then(m => ({ default: m.SurfaceEditor })))
const ProductInfoEditor = lazy(() => import('./SurfaceEditor').then(m => ({ default: m.ProductInfoEditor })))
const ArtworkEditor = lazy(() => import('./ArtworkEditor').then(m => ({ default: m.ArtworkEditor })))

type Props = {
  showArtwork: boolean
  showType: boolean
  showSurface: boolean
  design: Design
  onChange: (updates: Partial<Design>) => void
  onCloseArtwork: () => void
  onCloseType: () => void
  onCloseSurface: () => void
}

function Drawer({ title, closeLabel, onClose, className = 'specs-drawer', children }: { title: string; closeLabel: string; onClose: () => void; className?: string; children: ReactNode }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, x: 280 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 280 }}>
      <div className="specs-drawer-header">
        <h3>{title}</h3>
        <button className="icon-button" aria-label={closeLabel} onClick={onClose}><X size={18} /></button>
      </div>
      <div className="specs-drawer-content">{children}</div>
    </motion.div>
  )
}

/** Print / Type / Material drawers of the Studio, memoized so chat typing and streaming never re-render them. */
export const StudioDrawers = memo(function StudioDrawers({ showArtwork, showType, showSurface, design, onChange, onCloseArtwork, onCloseType, onCloseSurface }: Props) {
  return (
    <>
      <AnimatePresence>
        {showArtwork && (
          <Drawer key="artwork" className="specs-drawer print-drawer" title="Print designs & images" closeLabel="Close print designs" onClose={onCloseArtwork}>
            <Suspense fallback={<p className="panel-description">Loading print designs…</p>}><ArtworkEditor design={design} onChange={onChange} /></Suspense>
          </Drawer>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showType && (
          <Drawer key="type" title="Typography & branding" closeLabel="Close typography" onClose={onCloseType}>
            <TypographyEditor design={design} onChange={onChange} />
          </Drawer>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showSurface && (
          <Drawer key="surface" title="Textures & product information" closeLabel="Close textures" onClose={onCloseSurface}>
            <Suspense fallback={<p className="panel-description">Loading textures…</p>}>
              <SurfaceEditor design={design} onChange={onChange} />
              <ProductInfoEditor design={design} onChange={onChange} />
            </Suspense>
          </Drawer>
        )}
      </AnimatePresence>
    </>
  )
})
