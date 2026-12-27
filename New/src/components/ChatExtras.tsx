import { memo } from 'react'
import { ArrowRight, ArrowUp, Check, WandSparkles } from 'lucide-react'

type PaletteProps = {
  palette: string[]
  selected: string
  disabled: boolean
  onPick: (color: string) => void
}

/** Reference palette swatches shown under the chat. Memoized so typing or streaming does not re-render them. */
export const ChatPalette = memo(function ChatPalette({ palette, selected, disabled, onPick }: PaletteProps) {
  return (
    <div className="chat-palette">
      <span>YOUR REFERENCE PALETTE</span>
      <div>
        {palette.map(color => (
          <button
            key={color}
            onClick={() => onPick(color)}
            className="color-swatch"
            disabled={disabled}
            aria-label={`Pick reference color ${color}`}
            style={{ background: color }}
          >
            {selected === color && <Check size={13} />}
          </button>
        ))}
      </div>
    </div>
  )
})

const SUGGESTIONS = ['Improve the typography', 'Explore a new structure', 'Review this design']

type SuggestionsProps = {
  magicMode: boolean
  onMagicChip: () => void
  onSuggest: (text: string) => void
}

/** Quick-action chips above the composer. */
export const ChatSuggestions = memo(function ChatSuggestions({ magicMode, onMagicChip, onSuggest }: SuggestionsProps) {
  return (
    <div className="chat-suggestions">
      <button type="button" className={`magic-chip ${magicMode ? 'active' : ''}`} aria-pressed={magicMode} onClick={onMagicChip}>
        <WandSparkles size={12} /> Magic Build
      </button>
      {SUGGESTIONS.map(suggestion => (
        <button key={suggestion} onClick={() => onSuggest(suggestion)}>
          {suggestion}
          <ArrowUp size={12} />
        </button>
      ))}
    </div>
  )
})

const IDEAS = ['A rigid gift box for a silver spoon', 'A kraft mailer for candles', 'A tall tea canister, matte navy']

/** Empty-chat welcome with starter ideas. Memoized so typing or streaming does not re-render it. */
export const ChatEmptyState = memo(function ChatEmptyState({ onIdea }: { onIdea: (idea: string) => void }) {
  return (
    <div className="sx-empty">
      <h3>What are we<br /><em>making?</em></h3>
      <p>Describe it in a sentence. I'll plan the structure, board and finish, then build it in 3D.</p>
      <div className="sx-ideas">
        {IDEAS.map(idea => (
          <button key={idea} onClick={() => onIdea(idea)}><span>{idea}</span><ArrowUp size={14} /></button>
        ))}
      </div>
    </div>
  )
})

type MagicCardProps = { hasIdea: boolean; onMagic: () => void }

/** "Magic Build" call-to-action card. Memoized so typing in chat only re-renders it when the idea flag flips. */
export const MagicBuildCard = memo(function MagicBuildCard({ hasIdea, onMagic }: MagicCardProps) {
  return (
    <button type="button" className="magic-build-card" onClick={onMagic}>
      <span><WandSparkles size={16} /></span>
      <div><strong>Magic Build</strong><small>{hasIdea ? 'Build the whole package from your idea: shape, size, materials, colours, type and artwork.' : 'Describe your product in one sentence and watch it build live.'}</small></div>
      <ArrowRight size={14} />
    </button>
  )
})

type FlatTabsProps = { mode: 'projection' | 'layout'; onMode: (m: 'projection' | 'layout') => void }

/** 2D view switch: full unfolded layout vs. front / back / top projections. */
export const FlatViewTabs = memo(function FlatViewTabs({ mode, onMode }: FlatTabsProps) {
  return (
    <div className="flat-view-tabs">
      <button className={mode === 'layout' ? 'selected' : ''} onClick={() => onMode('layout')}>Full unfolded design</button>
      <button className={mode === 'projection' ? 'selected' : ''} onClick={() => onMode('projection')}>Front / back / top views</button>
    </div>
  )
})
