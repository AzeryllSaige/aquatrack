import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Icon from '../components/Icon'
import BottomNav from '../components/BottomNav'
import StatusBar from '../components/StatusBar'

const settingsItems = [
  { title: 'Manage Users', description: 'Add, remove, and manage user accounts', icon: 'users', path: '/admin/manage-users' },
  { title: 'Store Settings', description: 'Update store information and preferences', icon: 'store', path: '/admin/store-settings' },
  { title: 'Security', description: 'Manage security settings and access', icon: 'shield', path: '/admin/security' },
  { title: 'Application Settings', description: 'Configure app preferences', icon: 'settings', path: '/admin/application-settings' },
  { title: 'Disabled Accounts', description: 'Manage disabled accounts', icon: 'ban', path: '/admin/disabled-accounts' },
]

export default function AdminSettings() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="figma-screen settings-home-screen">
      <div className="settings-home-heading">
        <StatusBar />
        <header className="settings-home-header">
          <button className="settings-home-back" onClick={() => navigate('/admin/dashboard')} aria-label="Back to dashboard"><Icon name="arrow-left" size={16} /></button>
          <h1>Admin Settings</h1>
        </header>
      </div>

      <div className="settings-home-content">
        <section className="settings-profile-card">
          <div className="settings-profile-avatar"><Icon name="user" size={22} /></div>
          <div className="settings-profile-copy">
            <strong>{user?.name || 'Admin User'}</strong>
            <span>{user?.email || 'admin@store.com'}</span>
            <small>Administrator</small>
          </div>
        </section>

        <div className="settings-action-list">
          {settingsItems.map((item) => (
            <button className="settings-action-card" key={item.path} onClick={() => navigate(item.path)}>
              <span className="settings-action-icon"><Icon name={item.icon} size={19} /></span>
              <span className="settings-action-copy">
                <strong>{item.title}</strong>
                <small>{item.description}</small>
              </span>
              <Icon name="chevron-right" size={17} />
            </button>
          ))}
        </div>

        <button className="settings-logout-button" onClick={handleLogout}>
          <Icon name="logout" size={17} />
          <span>Log Out</span>
        </button>
      </div>
      <BottomNav />
    </div>
  )
}
