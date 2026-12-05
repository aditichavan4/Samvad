
import {
  Activity, BookOpen, Home, MessageCircle, Settings,
  Heart, X, Sparkles,
} from 'lucide-react'

const navigation = [
  { name: 'Overview', icon: Home },
  { name: 'Communication', icon: MessageCircle },
  { name: 'My phrases', icon: BookOpen },
  { name: 'Gesture studio', icon: Activity, soon: true },
  { name: 'Settings', icon: Settings },
]

export default function Sidebar({ activePage, onNavigate, open, onClose }) {
  return (
    <>
      {open && (
        <button
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">
            <MessageCircle size={25} />
          </div>

          <div className="brand-copy">
            <h1>SAMVAD</h1>
            <span>COMMUNICATION FOR ALL</span>
          </div>

          <button
            className="mobile-close"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">YOUR WORKSPACE</div>

        <nav className="navigation" aria-label="Main navigation">
          {navigation.map(({ name, icon: Icon, soon }) => (
            <button
              key={name}
              className={`nav-item ${activePage === name ? 'active' : ''}`}
              onClick={() => onNavigate(name)}
              aria-current={activePage === name ? 'page' : undefined}
            >
              <Icon size={19} />
              <span>{name}</span>
              {soon && <span className="coming-soon">SOON</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon">
              <Heart size={18} />
            </div>
            <h3>Every voice matters.</h3>
            <p>
              Your thoughts deserve to be heard.
              Express yourself your way.
            </p>
            <Sparkles className="support-sparkle" size={35} />
          </div>

          <div className="profile-mini">
            <div className="avatar">S</div>
            <div>
              <strong>My Profile</strong>
              <span>Your personal space</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
