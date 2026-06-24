import { menuSections } from '../data/menu.js'
import mascot from '../assets/mascot.png'

// 좌측 메뉴. active 항목 + action 가진 항목만 동작, 나머지는 표시용.
export default function Sidebar({ onAction }) {
  return (
    <aside className="sidebar">
      {menuSections.map((section) => (
        <div className="menu-section" key={section.title}>
          <div className="menu-section-title">{section.title}</div>
          {section.items.map((item) => (
            <button
              type="button"
              key={item.label}
              className={`menu-item ${item.active ? 'active' : ''}`}
              tabIndex={item.active || item.action ? 0 : -1}
              onClick={() => item.action && onAction?.(item.action)}
            >
              {item.useImg ? (
                <img className="menu-icon menu-icon-img" src={mascot} alt="" />
              ) : (
                <span className="menu-icon">{item.icon}</span>
              )}
              <span className="menu-text">{item.label}</span>
              {item.badge && <span className="menu-badge">{item.badge}</span>}
            </button>
          ))}
        </div>
      ))}
    </aside>
  )
}
