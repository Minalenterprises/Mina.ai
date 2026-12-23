import { memo } from 'react'
import { Rotate3D, RotateCcw, Scissors, ShoppingBag } from 'lucide-react'
import type { Design, PreviewSettings } from '../lib/types'

type Props = {
  design: Design
  view: '3d' | '2d'
  flatMode: 'layout' | 'projection'
  cameraView: PreviewSettings['camera']
  openBox: boolean
  autoRotate: boolean
  onCamera: (camera: PreviewSettings['camera']) => void
  onToggleLid: () => void
  onToggleAutoRotate: () => void
  onResetView: () => void
  onPatch: (updates: Partial<Design>) => void
  onNotify: (message: string) => void
}

/** Bottom bar under the 3D canvas (camera, lid, top, handles, auto-rotate, reset). Memoized so chat typing never re-renders it. */
export const PreviewControls = memo(function PreviewControls({ design, view, flatMode, cameraView, openBox, autoRotate, onCamera, onToggleLid, onToggleAutoRotate, onResetView, onPatch, onNotify }: Props) {
  if (!(view === '3d' || flatMode === 'projection')) {
    return <div className="design-preview-bottom"><span>1:1 mm · cut / crease / perf · 3 mm bleed & safe zone · crop marks · editable SVG, CorelDRAW & PDF export</span></div>
  }
  const camera = view === '2d' && cameraView === 'perspective' ? 'front' : cameraView
  return (
    <div className="design-preview-bottom">
      <span><Rotate3D size={15} /> {view === '3d' ? 'Drag to orbit · Scroll to zoom' : 'True-scale orthographic projection'}</span>
      <div className="canvas-control-buttons">
        <select aria-label="Preview camera" value={camera} onChange={e => onCamera(e.target.value as PreviewSettings['camera'])}>
          {view === '3d' && <option value="perspective">Perspective</option>}
          <option value="front">Front</option><option value="back">Back</option><option value="top">Top</option><option value="bottom">Bottom</option>
        </select>
        {!design.openTop && design.category !== 'Bag' && (
          <button className="open-box-button" onClick={onToggleLid}>{openBox ? 'Close lid' : 'Open lid'}</button>
        )}
        <button
          className={`pill-toggle ${design.openTop ? 'active' : ''}`}
          onClick={() => { const next = !design.openTop; onPatch({ openTop: next }); onNotify(next ? 'Top removed — open style' : 'Top cover added') }}
          title={design.openTop ? 'Add top cover' : 'Remove top (open container)'}
        >
          <Scissors size={14} /> {design.openTop ? 'Add Top' : 'Remove Top'}
        </button>
        <button
          className={`pill-toggle ${design.hasHandles ? 'active' : ''}`}
          onClick={() => { const next = !design.hasHandles; onPatch({ hasHandles: next }); onNotify(next ? 'Handles attached' : 'Handles removed') }}
          title={design.hasHandles ? 'Remove handles' : 'Add bag handles'}
        >
          <ShoppingBag size={14} /> {design.hasHandles ? 'No Handles' : 'Add Handles'}
        </button>
        <button className={autoRotate ? 'active' : ''} onClick={onToggleAutoRotate} title="Toggle auto rotation" aria-label="Toggle auto rotation"><Rotate3D size={17} /></button>
        <button onClick={onResetView} title="Reset view" aria-label="Reset 3D view"><RotateCcw size={16} /></button>
      </div>
    </div>
  )
})
