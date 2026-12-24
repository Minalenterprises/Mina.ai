import { memo } from 'react'
import type { Design } from '../lib/types'
import { getSurface, TEXTURES } from '../lib/textures'
import { getTypography, printedText } from '../lib/typography'
import { getProductInfo } from '../lib/product-info'

/** Quick spec chips and the collapsible design-details panel. Memoized: only re-renders when the design changes. */
export const DesignDetails = memo(function DesignDetails({ design, onEditSurface }: { design: Design; onEditSurface: () => void }) {
  const typography = getTypography(design)
  const surface = getSurface(design)
  return (
    <>
      <div className="design-spec-strip">
        <span className="spec-color-chip">
          <i style={{ background: design.color }} />
          {design.color.toUpperCase()}
        </span>
        <span>{design.material}</span>
        <span>{design.finish} finish</span>
        <span>{design.dimensions.length} × {design.dimensions.width} × {design.dimensions.height} mm</span>
        <span>{design.quantity} units</span>
      </div>

      <details className="design-detail-panel">
        <summary>Design details & product information</summary>
        <dl>
          <div><dt>Print</dt><dd>{printedText(design)}</dd></div>
          <div><dt>Typeface</dt><dd>{typography.fontFamily} · {typography.fontWeight}</dd></div>
          <div><dt>Surface</dt><dd>{TEXTURES.find(texture => texture.id === surface.texture)?.name || 'Smooth'} · {surface.scale}×</dd></div>
          <div><dt>Printed artwork</dt><dd>{design.artwork?.enabled ? `${design.artwork.name || 'Custom print'}; ${design.artwork.layers?.length || 0} motifs; ${design.artwork.tileSize || 80} mm repeat${design.artwork.image ? '; image artwork included' : ''}` : 'None'}</dd></div>
          <div><dt>Structure</dt><dd>{design.structure || 'standard'} · {design.openTop ? 'No lid' : 'With lid'} · {design.hasHandles ? 'Rope handles' : 'No handles'}</dd></div>
          <div><dt>Inside / accent</dt><dd>{design.innerColor || 'Coordinated lining'} / {design.accentColor || 'Coordinated accent'}</dd></div>
          <div><dt>Accessories</dt><dd>{design.modelParts?.map(part => part.name).join(', ') || 'None'}</dd></div>
          {Object.entries(getProductInfo(design)).filter(([key, value]) => typeof value === 'string' && value && key !== 'placement').map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{String(value)}</dd></div>)}
        </dl>
        <button className="button button-outline button-sm" onClick={onEditSurface}>Edit textures & information</button>
      </details>
    </>
  )
})
