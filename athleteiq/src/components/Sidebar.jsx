import { NAV_ITEMS } from '../utils/constants'

export default function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <div className="sidebar__logo-mark">AthleteIQ</div>
        <div className="sidebar__logo-sub">AI Sports Science</div>
      </div>

      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-item${page === item.id ? ' nav-item--active' : ''}`}
            onClick={() => setPage(item.id)}
          >
            <span className="nav-item__icon" aria-hidden="true">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar__footer">
        <span>Powered by </span>
        <span style={{ color: 'var(--accent)' }}>Claude AI</span>
      </div>
    </aside>
  )
}
