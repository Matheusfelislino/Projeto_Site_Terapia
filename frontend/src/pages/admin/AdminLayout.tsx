import { useState } from 'react'
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import {
  FaLeaf, FaTachometerAlt, FaCalendarAlt, FaUsers, FaFolder,
  FaSignOutAlt, FaBars, FaTimes, FaExternalLinkAlt, FaCog
} from 'react-icons/fa'
import './AdminLayout.css'

export default function AdminLayout() {
  const { admin, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  const menuItems = [
    { to: '/admin', icon: <FaTachometerAlt />, label: 'Dashboard', exact: true },
    { to: '/admin/calendario', icon: <FaCalendarAlt />, label: 'Calendário' },
    { to: '/admin/pacientes', icon: <FaUsers />, label: 'Pacientes' },
    { to: '/admin/arquivos', icon: <FaFolder />, label: 'Arquivos' },
    { to: '/admin/configuracoes', icon: <FaCog />, label: 'Configurações' },
  ]

  const isActive = (to: string, exact?: boolean) => {
    if (exact) return location.pathname === to
    return location.pathname === to || location.pathname.startsWith(to + '/')
  }

  const currentLabel = menuItems.find(m => isActive(m.to, m.exact))?.label || 'Painel'

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar${sidebarOpen ? ' admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__header">
          <div className="admin-sidebar__logo">
            <FaLeaf />
            <span>Terapia</span>
          </div>
          <button className="admin-sidebar__close" onClick={() => setSidebarOpen(false)}>
            <FaTimes />
          </button>
        </div>

        <div className="admin-sidebar__admin">
          <div className="admin-sidebar__avatar">
            {admin?.name?.charAt(0) || 'T'}
          </div>
          <div>
            <strong>{admin?.name || 'Terapeuta'}</strong>
            <span>{admin?.email}</span>
          </div>
        </div>

        <nav className="admin-sidebar__nav">
          {menuItems.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={`admin-sidebar__link${isActive(item.to, item.exact) ? ' admin-sidebar__link--active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <a href="/" target="_blank" rel="noopener noreferrer" className="admin-sidebar__link">
            <FaExternalLinkAlt />
            <span>Ver site público</span>
          </a>
          <button className="admin-sidebar__link admin-sidebar__logout" onClick={handleLogout}>
            <FaSignOutAlt />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="admin-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="admin-topbar__menu" onClick={() => setSidebarOpen(true)}>
            <FaBars />
          </button>
          <div className="admin-topbar__title">
            {currentLabel}
          </div>
          <div className="admin-topbar__right">
            <span className="admin-topbar__name">{admin?.name}</span>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
