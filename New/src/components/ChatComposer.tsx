import { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ArrowUp, Loader2, Paperclip, Square, WandSparkles } from 'lucide-react'

export interface ChatComposerHandle {
  /** Latest text in the box (read without re-rendering the page). */
  getText: () => string
  setText: (text: string) => void
  focus: () => void
}

interface Props {
  initial: string
  aiActive: boolean
  thinking: boolean
  magicMode: boolean
  uploading: boolean
  onSubmit: (text: string, mode: 'chat' | 'magic') => void
  onStop: () => void
  onPickFile: () => void
  onMagic: () => void
  onEscapeMagic: () => void
  /** Fires only when the box flips between empty and not empty. */
  onHasText: (has: boolean) => void
}

/**
 * The chat input. Its draft lives here, so every keystroke re-renders only this
 * small panel instead of the whole 1,300-line Studio page.
 */
export const ChatComposer = memo(forwardRef<ChatComposerHandle, Props>(function ChatComposer(
  { initial, aiActive, thinking, magicMode, uploading, onSubmit, onStop, onPickFile, onMagic, onEscapeMagic, onHasText }, ref,
) {
  const [text, setTextState] = useState(initial)
  const textRef = useRef(initial)
  const hadText = useRef(!!initial.trim())
  const area = useRef<HTMLTextAreaElement>(null)

  const setText = useCallback((next: string) => {
    textRef.current = next
    setTextState(next)
    const has = !!next.trim()
    if (has !== hadText.current) { hadText.current = has; onHasText(has) }
  }, [onHasText])

  useImperativeHandle(ref, () => ({
    getText: () => textRef.current,
    setText,
    focus: () => area.current?.focus(),
  }), [setText])

  const submit = () => {
    const value = textRef.current
    if (!value.trim()) return
    onSubmit(value, magicMode ? 'magic' : 'chat')
  }

  return (
    <form
      className={`studio-compose ${thinking ? 'is-thinking' : ''} ${magicMode ? 'is-magic' : ''}`}
      onSubmit={e => { e.preventDefault(); submit() }}
    >
      <textarea
        ref={area}
        aria-label={magicMode ? 'Describe your product for Magic Build' : 'Message minal about your product'}
        placeholder={
          !aiActive
            ? 'Connect AI in Settings, or use the design editors…'
            : magicMode
              ? 'One sentence, e.g. "matte black luxury perfume box with gold foil logo"'
              : 'Say anything: "make a hexagonal box", "remove the top", "shopping bag with handles"…'
        }
        value={text}
        onChange={e => setText(e.target.value)}
        maxLength={2000}
        rows={2}
        onKeyDown={e => {
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit() }
          if (e.key === 'Escape' && magicMode) onEscapeMagic()
        }}
      />
      <div>
        <button type="button" className="icon-button" aria-label="Upload a reference image" title="Upload a reference image" disabled={uploading || thinking} onClick={onPickFile}>
          {uploading ? <Loader2 size={18} className="spin" /> : <Paperclip size={18} />}
        </button>
        <button type="button" className={`icon-button magic-button ${magicMode ? 'active' : ''}`} aria-label="Magic Build: build the whole package from one sentence" title="Magic Build: build the whole package from one sentence" disabled={!aiActive || uploading} onClick={onMagic}>
          <WandSparkles size={17} />
        </button>
        <button
          type={thinking ? 'button' : 'submit'}
          onClick={thinking ? onStop : undefined}
          className="send-button"
          aria-label={thinking ? 'Stop AI request' : 'Send message'}
          disabled={thinking ? false : !text.trim() || !aiActive || uploading}
        >
          {thinking ? <Square size={15} /> : <ArrowUp size={18} />}
        </button>
      </div>
    </form>
  )
}))
