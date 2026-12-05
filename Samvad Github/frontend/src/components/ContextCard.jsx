
import {
  BookOpen, Heart, Home, Plane, ArrowRight,
} from 'lucide-react'

const icons = {
  home: Home,
  heart: Heart,
  plane: Plane,
  book: BookOpen,
}

export default function ContextCard({ context, onClick }) {
  const Icon = icons[context.icon] || MessageCircleFallback

  return (
    <button
      className={`context-card ${context.color}`}
      onClick={onClick}
    >
      <div className="context-icon">
        <Icon size={25} />
      </div>

      <div className="context-card-text">
        <h4>{context.name}</h4>
        <p>{context.description}</p>

        <span className="context-explore">
          Explore messages
          <ArrowRight size={13} />
        </span>
      </div>

      <div className="context-emoji" aria-hidden="true">
        {context.emoji}
      </div>
    </button>
  )
}

function MessageCircleFallback() {
  return <span aria-hidden="true">💬</span>
}
