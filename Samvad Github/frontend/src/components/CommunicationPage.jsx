
import { Sparkles } from 'lucide-react'
import PictureBoard from './PictureBoard'
import SentenceBuilder from './SentenceBuilder'

export default function CommunicationPage({
  contexts,
  selectedContext,
  onSelectContext,
  customCards,
  language,
  favorites,
  onToggleFavorite,
  sentence,
  setSentence,
  onAddPhrase,
  onSave,
  onSpeak,
  onStop,
  notice,
  isSpeaking,
}) {
  return (
    <div className="page-content communication-page">

      <div className="communication-intro">
        <div>
          <div className="eyebrow">
            <Sparkles size={15} />
            YOUR VOICE, YOUR WAY
          </div>

          <h2 className="simple-heading">
            Let's communicate.
          </h2>

          <p className="welcome-description">
            Choose pictures, build your message and
            let SAMVAD speak for you.
          </p>
        </div>

        <div
          className="communication-decoration"
          aria-hidden="true"
        >
          💬
        </div>
      </div>

      <div className="context-selector" aria-label="Communication contexts">
        {contexts.map(context => (
          <button
            key={context.id}
            className={`context-tab ${
              selectedContext.id === context.id ? 'selected' : ''
            }`}
            onClick={() => onSelectContext(context)}
            aria-pressed={selectedContext.id === context.id}
          >
            <span>{context.emoji}</span>
            {context.name}
          </button>
        ))}
      </div>

      <div className="communication-layout">
        <PictureBoard
          context={selectedContext}
          customCards={customCards}
          language={language}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          onAddPhrase={onAddPhrase}
        />

        <SentenceBuilder
          sentence={sentence}
          setSentence={setSentence}
          onSave={onSave}
          onSpeak={onSpeak}
          onStop={onStop}
          notice={notice}
          isSpeaking={isSpeaking}
        />
      </div>

      <section className="language-preview" aria-live="polite">
        <span className="section-kicker">CURRENT LANGUAGE</span>

        <span>
          {language === 'hi-IN'
            ? 'हिन्दी'
            : language === 'mr-IN'
              ? 'मराठी'
              : 'English'}
        </span>

        <p>
          Picture labels and supported speech phrases follow
          your selected language. Custom cards can include
          their own translations in My phrases.
        </p>
      </section>

    </div>
  )
}
