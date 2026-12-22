import { memo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, X } from 'lucide-react'
import { safeName } from '../lib/utils'

type Shot = { label: string; image: string }

/** Full-screen preview of a design screenshot. Memoized and self-contained; closes on Escape or backdrop click. */
export const ShotLightbox = memo(function ShotLightbox({ shot, designName, onClose }: { shot: Shot | null; designName: string; onClose: () => void }) {
  useEffect(() => {
    if (!shot) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [shot, onClose])

  return (
    <AnimatePresence>
      {shot && (
        <motion.div className="shot-lightbox" role="dialog" aria-modal="true" aria-label={`${shot.label} view`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.figure initial={{ scale: .96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .97 }} onClick={e => e.stopPropagation()}>
            <img src={shot.image} alt={`${designName} — ${shot.label.toLowerCase()} view`} />
            <figcaption>
              <span>{designName} · {shot.label}</span>
              <span>
                <button type="button" className="button button-lime button-sm" autoFocus onClick={() => { const a = document.createElement('a'); a.href = shot.image; a.download = `${safeName(designName)}-${safeName(shot.label)}.${shot.image.startsWith('data:image/webp') ? 'webp' : 'jpg'}`; a.click() }}><Download size={14} /> Download</button>
                <button type="button" className="icon-button" aria-label="Close preview" onClick={onClose}><X size={16} /></button>
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
})
