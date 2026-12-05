
import { useMemo, useState } from 'react'
import { Plus, Search, Star, X } from 'lucide-react'
import { getItemLabel } from '../data/communicationData'

export default function PictureBoard({
  context,
  customCards,
  language,
  favorites,
  onToggleFavorite,
  onAddPhrase,
}) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const items = useMemo(() => [
    ...context.items,
    ...customCards.filter(card => card.contextId === context.id),
  ], [context, customCards])

  const categories = [
    'All',
    ...new Set(items.map(item => item.category || 'Other')),
  ]

  const visibleItems = items.filter(item => {
    const label = getItemLabel(item, language).toLowerCase()
    const english = item.title.toLowerCase()
    const query = search.toLowerCase()

    const matchesSearch =
      label.includes(query) || english.includes(query)

    const matchesCategory =
      activeCategory === 'All' || item.category === activeCategory

    return matchesSearch && matchesCategory
  })

  const resetFilters = () => {
    setActiveCategory('All')
    setSearch('')
  }

  return (
    <section className="board-section">

      <div className="board-heading">
        <div>
          <span className="section-kicker">
            PICTURE COMMUNICATION BOARD
          </span>
          <h3>{context.name} messages</h3>
          <p>Select one or more pictures to build a sentence.</p>
        </div>

        <div className="board-count">
          {visibleItems.length} MESSAGES
        </div>
      </div>

      <div className="board-tools">
        <div className="search-box">
          <Search size={17} />

          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Find a message..."
            aria-label="Find a message"
          />

          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      <div className="category-filters">
        {categories.map(category => (
          <button
            key={category}
            className={`filter-chip ${
              activeCategory === category ? 'filter-active' : ''
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="picture-board">
        {visibleItems.length > 0 ? (
          visibleItems.map(item => {
            const isFavorite = favorites.includes(item.id)

            return (
              <div className="picture-card-wrap" key={item.id}>
                <button
                  className="picture-card"
                  onClick={() => onAddPhrase(getItemLabel(item, language))}
                >
                  <span className="picture-emoji">{item.emoji}</span>
                  <strong>{getItemLabel(item, language)}</strong>
                  <span className="picture-add">
                    <Plus size={14} />
                  </span>
                </button>

                <button
                  className={`picture-favorite ${
                    isFavorite ? 'is-favorite' : ''
                  }`}
                  onClick={() => onToggleFavorite(item.id)}
                  aria-label={`${isFavorite ? 'Remove' : 'Add'} ${
                    item.title
                  } ${isFavorite ? 'from' : 'to'} favourites`}
                  aria-pressed={isFavorite}
                >
                  <Star
                    size={14}
                    fill={isFavorite ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            )
          })
        ) : (
          <div className="board-empty">
            <Search size={30} />
            <h3>No messages found</h3>
            <p>Try a different search or category.</p>

            <button className="text-link" onClick={resetFilters}>
              Clear filters
            </button>
          </div>
        )}
      </div>

    </section>
  )
}
