
import {
  MessageCircle, Mic, Save, Sparkles,
  Trash2, Volume2, RotateCcw,
} from 'lucide-react'

export default function SentenceBuilder({
  sentence,
  setSentence,
  onSave,
  onSpeak,
  onStop,
  notice,
  isSpeaking,
}) {
  return (
    <aside className="sentence-panel">

      <div className="sentence-panel-top">
        <div className="sentence-panel-icon">
          <MessageCircle size={21} />
        </div>
        <span className="section-kicker">YOUR MESSAGE</span>
      </div>

      <h3>Build your sentence</h3>

      <p className="sentence-hint">
        Every picture you select adds to your message.
        You can also type directly below.
      </p>

      <textarea
        value={sentence}
        onChange={event => setSentence(event.target.value)}
        placeholder="Your message will appear here..."
        rows={5}
        aria-label="Your communication message"
      />

      <div className="sentence-actions">
        <button
          className="clear-button"
          onClick={() => setSentence('')}
        >
          <Trash2 size={15} />
          Clear
        </button>

        <button className="save-button" onClick={onSave}>
          <Save size={15} />
          Save phrase
        </button>
      </div>

      <button className="speak-button" onClick={onSpeak}>
        <Volume2 size={19} />
        Speak my message
      </button>

      <button
        className="stop-button"
        onClick={onStop}
        disabled={!isSpeaking}
      >
        <RotateCcw size={14} />
        Stop speaking
      </button>

      <div className="speech-note">
        <Mic size={14} />
        {isSpeaking
          ? 'SAMVAD is speaking...'
          : 'Your message will be read aloud.'}
      </div>

      <div className="sentence-tip">
        <Sparkles size={15} />
        <span>
          Tip: Combine pictures to express a complete thought.
        </span>
      </div>

      {notice && (
        <p className="inline-notice" role="status">
          {notice}
        </p>
      )}

    </aside>
  )
}
