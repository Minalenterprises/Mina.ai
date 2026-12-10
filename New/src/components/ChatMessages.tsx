import { memo } from 'react'
import { motion } from 'framer-motion'
import { Check, CheckCheck, RotateCcw, WandSparkles } from 'lucide-react'
import { MinalMark } from './Brand'
import { changeSummary } from '../lib/ai/labels'
import type { Design } from '../lib/types'

type Message = Design['messages'][number]
type Shot = { label: string; image: string }

type ItemProps = {
  message: Message
  designName: string
  canRetry: boolean
  onRetry: (messageId: string) => void
  onOpenShot: (shot: Shot) => void
}

const ChatMessage = memo(function ChatMessage({ message, designName, canRetry, onRetry, onOpenShot }: ItemProps) {
  return (
    <motion.div
      className={`studio-message message-${message.role}`}
      initial={{ opacity: 0, y: 7 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {message.role === 'assistant' && <span className="message-avatar"><MinalMark size={14} /></span>}
      <div>
        {message.image && <img className="reference-preview" src={message.image} alt="Uploaded design reference" />}
        {message.magic && <span className="magic-tag"><WandSparkles size={11} /> Magic Build</span>}
        {message.text && <p>{message.text}</p>}
        {message.role === 'assistant' && !message.error && (() => { const summary = message.summary || changeSummary(message.tools); return summary ? <span className="change-summary"><Check size={11} /> {summary}</span> : null })()}
        {!!message.shots?.length && <div className="design-shots">{message.shots.map(shot => <button key={shot.label} type="button" onClick={() => onOpenShot(shot)} aria-label={`Open ${shot.label.toLowerCase()} view larger`}><img src={shot.image} alt={`${designName} — ${shot.label.toLowerCase()} view`} loading="lazy" decoding="async" /><span>{shot.label}</span></button>)}</div>}
        {message.error && canRetry && <button className="retry-ai" onClick={() => onRetry(message.id)}>Retry request <RotateCcw size={12} /></button>}
        {message.role === 'user' && <CheckCheck size={12} className="message-tick" />}
      </div>
    </motion.div>
  )
})

type ListProps = {
  messages: Message[]
  designName: string
  canRetry: boolean
  onRetry: (messageId: string) => void
  onOpenShot: (shot: Shot) => void
}

/** The conversation list. Memoized so streaming text, progress and palette changes don't re-render every past message. */
export const ChatMessages = memo(function ChatMessages({ messages, designName, canRetry, onRetry, onOpenShot }: ListProps) {
  return <>{messages.map(message => <ChatMessage key={message.id} message={message} designName={designName} canRetry={canRetry} onRetry={onRetry} onOpenShot={onOpenShot} />)}</>
})
