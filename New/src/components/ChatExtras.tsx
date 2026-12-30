import { memo, type Ref } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUp, Check, PanelLeftClose, WandSparkles } from 'lucide-react'
import { MinalMark } from './Brand'
import { SiriOrb } from './SiriGlow'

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

type ChatHeaderProps = {
  thinking: boolean
  aiActive: boolean
  providerName?: string
  onHide: () => void
}

/** Chat panel header (name, online state, hide button). Memoized so typing does not re-render it. */
export const ChatHeader = memo(function ChatHeader({ thinking, aiActive, providerName, onHide }: ChatHeaderProps) {
  return (
    <div className="studio-chat-header sx-chat-head">
      <span className={`sx-chat-mark ${thinking ? 'busy' : ''}`}><MinalMark size={15} /></span>
      <div className="sx-chat-id">
        <h2 title={aiActive ? providerName : undefined}>minal</h2>
        <span className={aiActive ? 'ok' : 'off'}>{thinking ? 'designing…' : aiActive ? 'online' : 'offline'}</span>
      </div>
      <button className="sx-icon" aria-label="Hide conversation" title="Hide conversation" onClick={onHide}><PanelLeftClose size={16} /></button>
    </div>
  )
})

/** The "thinking" bubble with live progress and streamed text. */
export const ThinkingBubble = memo(function ThinkingBubble({ progress, streamText }: { progress: string; streamText: string }) {
  return (
    <div className="studio-message message-assistant">
      <span className="message-avatar"><MinalMark size={14} /></span>
      <div className="harness-progress" aria-live="polite"><span className="thinking-line"><SiriOrb active size={16} /><span className="shimmer-text">{progress || 'Thinking…'}</span></span>{streamText && <p className="stream-text">{streamText}</p>}</div>
    </div>
  )
})

type FooterProps = {
  aiActive: boolean
  fileRef: Ref<HTMLInputElement>
  onFile: (file: File) => void
}

/** Hidden reference-image input plus the keyboard hint under the composer. Memoized so typing does not re-render it. */
export const ChatFooter = memo(function ChatFooter({ aiActive, fileRef, onFile }: FooterProps) {
  return (
    <>
      <input
        className="visually-hidden"
        type="file"
        ref={fileRef}
        accept="image/png,image/jpeg,image/webp"
        onChange={e => {
          const file = e.target.files?.[0]
          if (file) onFile(file)
          e.target.value = ''
        }}
      />
      <p className="sx-foot">{aiActive ? <>Enter to send · Shift+Enter for a new line</> : <>AI is offline. <Link to="/admin?tab=settings">Connect a key</Link> or edit with the tools.</>}</p>
    </>
  )
})
