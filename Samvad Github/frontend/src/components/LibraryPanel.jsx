
import { useState } from 'react'
import {
  BookOpen, Check, Pencil, Plus,
  Trash2, Volume2, X,
} from 'lucide-react'

import {
  getItemLabel,
  makeId,
} from '../data/communicationData'

const EMOJI_CHOICES = [
  '✨', '🍎', '🥤', '🚰', '🛏️', '😊',
  '❤️', '🙏', '🤝', '🏠', '📚', '🚌',
  '💊', '🩺', '🎵', '⚽', '🚻', '🆘',
]

const CATEGORIES = [
  'Needs', 'Food', 'Feelings', 'Activities',
  'Social', 'Health', 'Other',
]

export default function LibraryPanel({
  savedPhrases,
  setSavedPhrases,
  customCards,
  onCreateCustomCard,
  onDeleteCustomCard,
  favoriteItems,
  onToggleFavorite,
  onSpeak,
  onUsePhrase,
  contexts,
  language,
}) {
  const [newPhrase, setNewPhrase] = useState('')
  const [editingIndex, setEditingIndex] = useState(null)
  const [editValue, setEditValue] = useState('')

  const [cardTitle, setCardTitle] = useState('')
  const [cardHindi, setCardHindi] = useState('')
  const [cardMarathi, setCardMarathi] = useState('')
  const [cardEmoji, setCardEmoji] = useState('✨')
  const [cardCategory, setCardCategory] = useState('Needs')
  const [cardContext, setCardContext] = useState(contexts[0].id)

  const [formNotice, setFormNotice] = useState('')

  const addPhrase = event => {
    event.preventDefault()

    const text = newPhrase.trim()

    if (!text) return

    if (savedPhrases.some(
      phrase => phrase.toLowerCase() === text.toLowerCase()
    )) {
      setFormNotice('That phrase is already saved.')
      return
    }

    setSavedPhrases(current => [...current, text])
    setNewPhrase('')
    setFormNotice('Phrase saved to your library.')
  }

  const saveEdit = event => {
    event.preventDefault()

    const text = editValue.trim()

    if (!text) return

    setSavedPhrases(current =>
      current.map((phrase, index) =>
        index === editingIndex ? text : phrase
      )
    )

    setEditingIndex(null)
    setEditValue('')
    setFormNotice('Phrase updated successfully.')
  }

  const createCard = event => {
    event.preventDefault()

    const title = cardTitle.trim()

    if (!title) {
      setFormNotice('Add an English phrase for your picture card.')
      return
    }

    onCreateCustomCard({
      id: makeId('custom'),
      title,
      hi: cardHindi.trim(),
      mr: cardMarathi.trim(),
      emoji: cardEmoji,
      category: cardCategory,
      contextId: cardContext,
    })

    setCardTitle('')
    setCardHindi('')
    setCardMarathi('')
    setCardEmoji('✨')
    setFormNotice(
      'Your custom picture card has been added to its selected board.'
    )
  }

  return (
    <div className="page-content library-page">

      <div className="eyebrow">
        <BookOpen size={15} />
        YOUR PERSONAL LIBRARY
      </div>

      <h2 className="simple-heading">
        Words that feel like you.
      </h2>

      <p className="welcome-description">
        Save everyday messages and create picture cards
        that reflect your own communication needs.
      </p>

      <section className="library-create-grid">

        <div className="add-phrase-section">
          <div className="create-heading">
            <span className="create-icon">💬</span>
            <div>
              <span className="section-kicker">QUICK SAVE</span>
              <h3>Create a personal phrase</h3>
            </div>
          </div>

          <p>Save a sentence you want to use frequently.</p>

          <form className="add-phrase-form" onSubmit={addPhrase}>
            <input
              value={newPhrase}
              onChange={event => setNewPhrase(event.target.value)}
              placeholder="For example: I would like some quiet time"
              maxLength={180}
              aria-label="New personal phrase"
            />

            <button className="primary-button" type="submit">
              <Plus size={16} />
              Add phrase
            </button>
          </form>
        </div>

        <div className="custom-card-section">
          <div className="create-heading">
            <span className="create-icon">🧩</span>
            <div>
              <span className="section-kicker">MAKE IT YOURS</span>
              <h3>Create a picture card</h3>
            </div>
          </div>

          <p>Add your own vocabulary to a communication board.</p>

          <form className="custom-card-form" onSubmit={createCard}>

            <label>
              Message in English
              <input
                value={cardTitle}
                onChange={event => setCardTitle(event.target.value)}
                placeholder="I want my favourite toy"
                maxLength={100}
              />
            </label>

            <div className="custom-card-form-row">
              <label>
                Hindi (optional)
                <input
                  value={cardHindi}
                  onChange={event => setCardHindi(event.target.value)}
                  placeholder="मुझे मेरा खिलौना चाहिए"
                />
              </label>

              <label>
                Marathi (optional)
                <input
                  value={cardMarathi}
                  onChange={event => setCardMarathi(event.target.value)}
                  placeholder="मला माझे खेळणे हवे आहे"
                />
              </label>
            </div>

            <div className="custom-card-form-row custom-card-options">
              <label>
                Picture symbol
                <select
                  value={cardEmoji}
                  onChange={event => setCardEmoji(event.target.value)}
                >
                  {EMOJI_CHOICES.map(emoji => (
                    <option key={emoji} value={emoji}>
                      {emoji}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Category
                <select
                  value={cardCategory}
                  onChange={event => setCardCategory(event.target.value)}
                >
                  {CATEGORIES.map(category => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>

              <label>
                Board
                <select
                  value={cardContext}
                  onChange={event => setCardContext(event.target.value)}
                >
                  {contexts.map(context => (
                    <option key={context.id} value={context.id}>
                      {context.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button className="primary-button" type="submit">
              <Plus size={16} />
              Add picture card
            </button>
          </form>
        </div>
      </section>

      {formNotice && (
        <p className="notice-message" role="status">
          {formNotice}
        </p>
      )}

      <section className="library-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">SAVED MESSAGES</span>
            <h3>Your phrase collection</h3>
          </div>

          <span className="section-count">
            {savedPhrases.length} SAVED
          </span>
        </div>

        {savedPhrases.length > 0 ? (
          <div className="saved-phrase-grid">
            {savedPhrases.map((phrase, index) => (
              <article
                className="saved-phrase-card"
                key={`${phrase}-${index}`}
              >
                <div className="saved-phrase-icon">💬</div>

                {editingIndex === index ? (
                  <form className="edit-phrase-form" onSubmit={saveEdit}>
                    <input
                      autoFocus
                      value={editValue}
                      onChange={event => setEditValue(event.target.value)}
                      aria-label="Edit saved phrase"
                    />

                    <button type="submit" aria-label="Save changes">
                      <Check size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingIndex(null)}
                      aria-label="Cancel edit"
                    >
                      <X size={16} />
                    </button>
                  </form>
                ) : (
                  <p>{phrase}</p>
                )}

                <div className="saved-phrase-actions">
                  <button
                    onClick={() => onSpeak(phrase)}
                    aria-label={`Speak ${phrase}`}
                    title="Speak"
                  >
                    <Volume2 size={16} />
                  </button>

                  <button
                    onClick={() => {
                      setEditingIndex(index)
                      setEditValue(phrase)
                    }}
                    aria-label={`Edit ${phrase}`}
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => onUsePhrase(phrase)}
                    aria-label={`Use ${phrase}`}
                    title="Use phrase"
                  >
                    <Plus size={16} />
                  </button>

                  <button
                    onClick={() => setSavedPhrases(current =>
                      current.filter((_, i) => i !== index)
                    )}
                    aria-label={`Delete ${phrase}`}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <BookOpen size={34} />
            <h3>Your library is waiting.</h3>
            <p>Save useful messages and they will appear here.</p>
          </div>
        )}
      </section>

      <section className="library-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">CUSTOM PICTURE VOCABULARY</span>
            <h3>Your picture cards</h3>
            <p>Personal cards appear on the board you selected.</p>
          </div>

          <span className="section-count">
            {customCards.length} CARDS
          </span>
        </div>

        {customCards.length ? (
          <div className="custom-card-list">
            {customCards.map(card => (
              <article className="custom-card-row" key={card.id}>
                <span className="custom-card-row-emoji">
                  {card.emoji}
                </span>

                <div className="custom-card-row-copy">
                  <strong>{card.title}</strong>
                  <span>
                    {contexts.find(
                      context => context.id === card.contextId
                    )?.name || 'Custom board'}
                    {' · '}
                    {card.category}
                  </span>
                </div>

                <button
                  onClick={() => onSpeak(getItemLabel(card, language))}
                  aria-label={`Speak ${card.title}`}
                >
                  <Volume2 size={17} />
                </button>

                <button
                  onClick={() => onDeleteCustomCard(card.id)}
                  aria-label={`Delete ${card.title}`}
                >
                  <Trash2 size={17} />
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-hint">
            You have not created any custom picture cards yet.
          </div>
        )}
      </section>

      <section className="library-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">QUICK FAVOURITES</span>
            <h3>Your starred messages</h3>
          </div>

          <span className="section-count">
            {favoriteItems.length} STARRED
          </span>
        </div>

        {favoriteItems.length ? (
          <div className="favorite-list">
            {favoriteItems.map(item => (
              <div className="favorite-row" key={item.id}>
                <span>{item.emoji}</span>

                <strong>{getItemLabel(item, language)}</strong>

                <button
                  onClick={() => onSpeak(getItemLabel(item, language))}
                  aria-label={`Speak ${item.title}`}
                >
                  <Volume2 size={16} />
                </button>

                <button
                  onClick={() => onToggleFavorite(item.id)}
                  aria-label={`Remove ${item.title} from favourites`}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-hint">
            Star a message on the communication board to keep it handy.
          </div>
        )}
      </section>

    </div>
  )
}
