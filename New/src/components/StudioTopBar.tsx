import { memo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Box, Layers3, Undo2, Redo2 } from 'lucide-react'

type Props = {
  name: string
  status: string
  view: '3d' | '2d'
  onView: (view: '3d' | '2d') => void
  canUndo: boolean
  canRedo: boolean
  busy: boolean
  storageAvailable: boolean
  onRestore: (direction: 'undo' | 'redo') => void
}

/** Slim top bar of the Studio. Memoized so chat typing and streaming do not re-render it. */
export const StudioTopBar = memo(function StudioTopBar({ name, status, view, onView, canUndo, canRedo, busy, storageAvailable, onRestore }: Props) {
  return (
    <div className="studio-topbar sx-bar">
      <div className="project-breadcrumb">
        <Link to="/projects" aria-label="Back to projects" className="sx-back"><ArrowLeft size={16} /></Link>
        <span className="project-title-live">{name}</span>
        <span className="sx-status">{status}</span>
      </div>
      <div className="sx-seg" role="tablist" aria-label="Preview mode">
        <span className="sx-seg-thumb" style={{ transform: `translateX(${view === '3d' ? 0 : 100}%)` }} />
        <button role="tab" aria-selected={view === '3d'} className={view === '3d' ? 'on' : ''} onClick={() => onView('3d')}><Box size={14} /> 3D</button>
        <button role="tab" aria-selected={view === '2d'} className={view === '2d' ? 'on' : ''} onClick={() => onView('2d')}><Layers3 size={14} /> Dieline</button>
      </div>
      <div className="sx-bar-right">
        <button className="sx-icon" aria-label="Undo design change" title="Undo" disabled={!canUndo || busy} onClick={() => onRestore('undo')}><Undo2 size={15} /></button>
        <button className="sx-icon" aria-label="Redo design change" title="Redo" disabled={!canRedo || busy} onClick={() => onRestore('redo')}><Redo2 size={15} /></button>
        <span className={`sx-sync ${!storageAvailable ? 'warn' : ''} ${busy ? 'busy' : ''}`} title={storageAvailable ? 'Every change saves instantly' : 'Browser storage is full'}><i />{busy ? 'Generating' : storageAvailable ? 'Saved' : 'Storage full'}</span>
      </div>
    </div>
  )
})
