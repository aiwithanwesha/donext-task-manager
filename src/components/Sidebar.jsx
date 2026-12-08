import { useState } from 'react'
import { NavLink } from 'react-router-dom'

function Sidebar() {

  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeMobileMenu = () => {
    setMobileOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Button */}

      <button
        className={`mobile-menu-btn ${mobileOpen ? 'menu-open' : ''}`}
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation menu"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Overlay */}

      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}

      <aside
        className={`sidebar
          ${collapsed ? 'collapsed' : ''}
          ${mobileOpen ? 'mobile-open' : ''}
        `}
      >

        <div className="sidebar-header">

          <h2 className="logo">
            DoNext<span>.</span>
          </h2>

          {/* Desktop Collapse Button */}

          <button
            className="collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
          >
            {collapsed ? '→' : '←'}
          </button>

        </div>

        <p className="menu-heading">MENU</p>

        <nav>

          <NavLink
            to="/"
            end
            title="Dashboard"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            <span className="nav-icon">▦</span>
            <span className="nav-text">Dashboard</span>
          </NavLink>

          <NavLink
            to="/tasks"
            title="My Tasks"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            <span className="nav-icon">☑</span>
            <span className="nav-text">My Tasks</span>
          </NavLink>

          <NavLink
            to="/upcoming"
            title="Upcoming"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            <span className="nav-icon">◷</span>
            <span className="nav-text">Upcoming</span>
          </NavLink>

          <NavLink
            to="/completed"
            title="Completed"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            <span className="nav-icon">✓</span>
            <span className="nav-text">Completed</span>
          </NavLink>

        </nav>

        <div className="sidebar-bottom">
          <p>Stay focused.</p>
          <small>One task at a time.</small>
        </div>

      </aside>
    </>
  )
}

export default Sidebar
