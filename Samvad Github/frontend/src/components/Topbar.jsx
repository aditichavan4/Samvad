
import { Bell, ChevronRight, Menu } from 'lucide-react'

export default function Topbar({ activePage, onMenu, onNotice }) {
  return (
    <header className="topbar">
      <button
        className="mobile-menu-button"
        onClick={onMenu}
        aria-label="Open navigation"
      >
        <Menu size={21} />
      </button>

      <div className="breadcrumb">
        <span>Workspace</span>
        <ChevronRight size={15} />
        <strong>{activePage}</strong>
      </div>

      <div className="topbar-actions">
        <span className="today-label">Your space. Your voice.</span>

        <button
          className="icon-button"
          aria-label="Notifications"
          onClick={onNotice}
        >
          <Bell size={19} />
        </button>

        <div className="avatar top-avatar" aria-label="Profile">
          S
        </div>
      </div>
    </header>
  )
}
