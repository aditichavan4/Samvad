
import {
  BookOpen, Check, Heart, MessageCircle,
  Sparkles, Volume2, ArrowRight,
} from 'lucide-react'

import ContextCard from './ContextCard'
import { getItemLabel } from '../data/communicationData'

export default function Overview({
  contexts,
  language,
  favoriteCount,
  savedCount,
  recentMessages,
  onOpenContext,
  onOpenCommunication,
  onUseMessage,
}) {
  const previewItems = contexts[0].items.slice(0, 4)

  return (
    <div className="page-content">

      <section className="welcome-row">
        <div className="welcome-copy">
          <div className="eyebrow">
            <Sparkles size={15} />
            A LITTLE SPACE, A BIG VOICE
          </div>

          <h2>
            Say it your way.
            <br />
            <span>Be understood.</span>
          </h2>

          <p className="welcome-description">
            Your thoughts, feelings and needs matter.
            Explore a simpler, more personal way to communicate
            with the world.
          </p>

          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={onOpenCommunication}
            >
              Start communicating
              <ArrowRight size={18} />
            </button>

            <span className="hero-note">
              <span className="live-dot" />
              Your space is ready
            </span>
          </div>
        </div>

        <div className="welcome-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="hero-emoji">💬</div>
          <div className="art-bubble bubble-one">Hello!</div>
          <div className="art-bubble bubble-two">♡</div>
          <div className="art-star star-one">✦</div>
          <div className="art-star star-two">✳</div>
          <div className="hero-art-caption">
            Your words.
            <br />
            Your world.
          </div>
        </div>
      </section>

      <section className="stats-row">
        <div className="stat-card">
          <div className="stat-icon stat-green">
            <MessageCircle size={20} />
          </div>
          <div>
            <strong>
              {contexts.reduce(
                (sum, context) => sum + context.items.length, 0
              )}
            </strong>
            <span>Ready-to-use messages</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-peach">
            <Heart size={20} />
          </div>
          <div>
            <strong>{favoriteCount}</strong>
            <span>Favourite messages</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-purple">
            <BookOpen size={20} />
          </div>
          <div>
            <strong>{savedCount}</strong>
            <span>Personal saved phrases</span>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="section-kicker">EXPLORE YOUR WORLD</span>
            <h3>Where would you like to communicate?</h3>
            <p>Choose a space to find the words you need.</p>
          </div>

          <span className="section-count">
            {String(contexts.length).padStart(2, '0')} SPACES
          </span>
        </div>

        <div className="context-grid">
          {contexts.map(context => (
            <ContextCard
              key={context.id}
              context={context}
              onClick={() => onOpenContext(context)}
            />
          ))}
        </div>
      </section>

      <section className="dashboard-lower">
        <div className="picture-preview">
          <div className="section-heading">
            <div>
              <span className="section-kicker">A GLIMPSE INSIDE</span>
              <h3>Your picture board</h3>
              <p>Tap a picture to express a thought.</p>
            </div>

            <button
              className="text-link"
              onClick={onOpenCommunication}
            >
              View all
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="preview-grid">
            {previewItems.map(item => (
              <button
                className="preview-tile"
                key={item.id}
                onClick={() =>
                  onUseMessage(getItemLabel(item, language), contexts[0])
                }
              >
                <span>{item.emoji}</span>
                <strong>{getItemLabel(item, language)}</strong>
              </button>
            ))}
          </div>
        </div>

        <div className="purpose-card">
          <div className="purpose-art">💚</div>
          <span className="section-kicker">OUR PROMISE</span>
          <h3>Communication without barriers.</h3>
          <p>
            Designed around people, not limitations.
            Because everyone deserves a way to express themselves.
          </p>
          <div className="purpose-footer">
            <Check size={16} />
            Made for everyone
          </div>
        </div>
      </section>

      {recentMessages.length > 0 && (
        <section className="recent-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">PICK UP WHERE YOU LEFT OFF</span>
              <h3>Recently used messages</h3>
            </div>
          </div>

          <div className="recent-list">
            {recentMessages.slice(0, 5).map((message, index) => (
              <button
                key={`${message}-${index}`}
                className="recent-chip"
                onClick={() => onUseMessage(message)}
              >
                <Volume2 size={14} />
                {message}
              </button>
            ))}
          </div>
        </section>
      )}

    </div>
  )
}
