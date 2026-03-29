import { Outlet, NavLink } from 'react-router-dom'
import { UserButton, useUser } from '@clerk/clerk-react'
import { useState } from 'react'

const NAV = [
  { to: '/app/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/app/add',       icon: '➕', label: 'Add Expense' },
  { to: '/app/history',   icon: '📋', label: 'History' },
]

export default function Layout() {
  const { user } = useUser()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <style>{`
        .shell { display: flex; min-height: 100vh; }
        .sidebar {
          width: 240px; background: var(--white); border-right: 1px solid var(--border);
          display: flex; flex-direction: column; padding: 24px 16px;
          position: sticky; top: 0; height: 100vh; flex-shrink: 0;
        }
        .mobile-bar {
          display: none; position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: var(--white); border-bottom: 1px solid var(--border);
          padding: 12px 16px; align-items: center; justify-content: space-between;
        }
        .mobile-menu {
          position: fixed; top: 57px; left: 0; right: 0; z-index: 99;
          background: var(--white); border-bottom: 1px solid var(--border);
          display: flex; flex-direction: column; padding: 12px; gap: 4px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        }
        .main-content {
          flex: 1; padding: 32px 32px 100px; max-width: 860px; width: 100%; overflow-x: hidden;
        }
        /* Bottom nav for mobile */
        .bottom-nav {
          display: none; position: fixed; bottom: 0; left: 0; right: 0; z-index: 100;
          background: var(--white); border-top: 1px solid var(--border);
          padding: 8px 0 12px;
        }
        .bottom-nav-inner { display: flex; justify-content: space-around; align-items: center; }
        .bottom-nav-item {
          display: flex; flex-direction: column; align-items: center; gap: 3px;
          text-decoration: none; padding: 6px 20px; border-radius: 10px;
          color: var(--muted); font-size: 11px; font-weight: 600; transition: color 0.15s;
        }
        .bottom-nav-item.active { color: var(--accent); }
        .bottom-nav-icon { font-size: 22px; }
        .nav-link {
          display: flex; align-items: center; gap: 10px; padding: 10px 12px;
          border-radius: var(--radius-sm); text-decoration: none; font-size: 14px;
          font-weight: 500; color: var(--muted); transition: all 0.15s;
        }
        .nav-link.active { background: var(--accent-light); color: var(--accent); }
        .nav-link:hover:not(.active) { background: var(--surface2); color: var(--ink); }
        @media (max-width: 768px) {
          .sidebar { display: none; }
          .mobile-bar { display: flex; }
          .main-content { padding: 72px 16px 90px; }
          .bottom-nav { display: block; }
        }
      `}</style>

      <div className="shell">
        {/* Desktop Sidebar */}
        <aside className="sidebar">
          <div style={s.logoWrap}>
            <div style={s.logoIcon}>💸</div>
            <span style={s.logoText}>Spend<span style={{ color: 'var(--accent)' }}>ly</span></span>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
            {NAV.map(n => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                <span style={{ fontSize: 16 }}>{n.icon}</span> {n.label}
              </NavLink>
            ))}
          </nav>
          <div style={s.userSection}>
            <UserButton afterSignOutUrl="/" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={s.userName}>{user?.firstName || user?.username || 'User'}</div>
              <div style={s.userEmail}>{user?.primaryEmailAddress?.emailAddress}</div>
            </div>
          </div>
        </aside>

        {/* Mobile Top Bar */}
        <div className="mobile-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ ...s.logoIcon, width: 30, height: 30, fontSize: 15 }}>💸</div>
            <span style={{ ...s.logoText, fontSize: 18 }}>Spendly</span>
          </div>
          <UserButton afterSignOutUrl="/" />
        </div>

        {/* Main */}
        <main className="main-content">
          <Outlet />
        </main>

        {/* Mobile Bottom Nav */}
        <nav className="bottom-nav">
          <div className="bottom-nav-inner">
            {NAV.map(n => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `bottom-nav-item${isActive ? ' active' : ''}`}>
                <span className="bottom-nav-icon">{n.icon}</span>
                {n.label.split(' ')[0]}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </>
  )
}

const s = {
  logoWrap: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32, paddingLeft: 8 },
  logoIcon: { width: 36, height: 36, background: 'var(--accent)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 },
  logoText: { fontSize: 20, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.5px' },
  userSection: { display: 'flex', alignItems: 'center', gap: 10, padding: '12px', borderTop: '1px solid var(--border)', marginTop: 'auto' },
  userName: { fontSize: 13, fontWeight: 600, color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  userEmail: { fontSize: 11, color: 'var(--muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
}
