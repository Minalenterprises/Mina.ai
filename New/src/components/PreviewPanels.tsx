import { memo, type RefObject } from 'react'
import { PackageCheck } from 'lucide-react'
import { ExportMenu, type ExportHandlers } from './ExportMenu'

type TagsProps = { category: string; structure?: string; openTop?: boolean; hasHandles?: boolean; customCode?: boolean }

/** Small tags over the preview (category, structure, open top, handles). Re-renders only when one of those changes. */
export const PreviewTags = memo(function PreviewTags({ category, structure, openTop, hasHandles, customCode }: TagsProps) {
  return (
    <div className="design-preview-top">
      <div className="structure-pills">
        <span className="concept-tag">{category.toUpperCase()}</span>
        {structure && structure !== 'standard' && <span className="concept-tag tag-accent">{structure.toUpperCase()}</span>}
        {openTop && <span className="concept-tag tag-accent">OPEN TOP</span>}
        {hasHandles && <span className="concept-tag tag-accent">HANDLES</span>}
        {customCode && <span className="concept-tag tag-accent">CUSTOM 3D CODE</span>}
      </div>
    </div>
  )
})

function ArrowUpRightIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M6 18 18 6M6 6h12v12" />
    </svg>
  )
}

/** Export menu, Order button and the disclaimer under the preview. */
export const BottomActions = memo(function BottomActions({ handlers, onOrder }: { handlers: RefObject<ExportHandlers | null>; onOrder: () => void }) {
  return (
    <>
      <div className="design-bottom-actions">
        <ExportMenu handlers={handlers} />
        <button className="button button-lime" onClick={onOrder}>
          <PackageCheck size={17} /> Order this design <ArrowUpRightIcon />
        </button>
      </div>
      <p className="design-disclaimer">3D concept preview · Print dimensions and structure need manufacturer review.</p>
    </>
  )
})
