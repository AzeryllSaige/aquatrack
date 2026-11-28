import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

const settingsSections = [
  {
    title: 'Account',
    items: [
      { label: 'Edit Profile', icon: 'user', route: 'edit-profile' },
      { label: 'Change Password', icon: 'lock', route: 'change-password' },
      { label: 'Security', icon: 'shield', route: 'security' },
      { label: 'Notifications', icon: 'bell', route: 'notifications' },
      { label: 'Language', icon: 'globe', route: 'language' },
    ]
  },
  {
    title: 'Store Management',
    items: [
      { label: 'Store Profile', icon: 'edit', route: 'edit-store-profile' },
      { label: 'Operating Hours', icon: 'clock', route: 'operating-hours' },
      { label: 'Payment Methods', icon: 'credit-card', route: 'payment-settings' },
      { label: 'Order Notifications', icon: 'bell', route: 'order-notifications' },
    ]
  },
  {
    title: 'User Management',
    items: [
      { label: 'Manage Customers', icon: 'users', route: 'customers' },
      { label: 'Manage Admins', icon: 'user-plus', route: 'manage-admins' },
      { label: 'Manage Riders', icon: 'bike', route: 'manage-riders' },
    ]
  },
  {
    title: 'Advanced',
    items: [
      { label: 'Add Admin', icon: 'user-plus', route: 'add-admin' },
      { label: 'Add Rider', icon: 'user-plus', route: 'add-rider' },
      { label: 'Enable/Disable Accounts', icon: 'lock', route: 'enable-disable' },
    ]
  }
]

export default function AdminSettings() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { storeProfile, paymentSettings, updateStoreProfile, updatePaymentSettings } = useSimulation()
  const firstName = user?.name?.split(' ')[0] || 'Admin'

  const [savedStore, setSavedStore] = useState(false)
  const [savedPayment, setSavedPayment] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleSaveStore = () => {
    updateStoreProfile({ name: storeProfile.name, operatingHours: storeProfile.operatingHours, paymentEnabled: storeProfile.paymentEnabled })
    setSavedStore(true)
  }

  const handleSavePayment = () => {
    updatePaymentSettings({ cashless: paymentSettings.cashless, mobilePayments: paymentSettings.mobilePayments })
    setSavedPayment(true)
  }

  return (
    <div className="screen">
      <div className="screen-header">
        <StatusBar />
        <header className="admin-header">
          <div className="admin-top">
            <div className="admin-logo">
              <Icon name="droplet" size={24} color="#0b6e99" />
            </div>
            <div>
              <div className="admin-brand-name">AquaTrack</div>
              <div className="admin-brand-tag">Admin Settings</div>
            </div>
          </div>
          <div className="admin-greet">
            <div className="admin-greet-name">Good morning, {firstName}!</div>
            <div className="admin-greet-sub">Configure your admin panel and store settings.</div>
          </div>
        </header>
      </div>

      <main className="screen-content">
        {settingsSections.map((section) => (
          <div key={section.title} className="settings-section">
            <h3 className="settings-section-title">{section.title}</h3>
            <div className="settings-list">
              {section.items.map((item) => (
                <button
                  key={item.label}
                  className="settings-item"
                  onClick={() => navigate(`/admin/${item.route}`)}
                >
                  <div className="settings-item-icon">
                    <Icon name={item.icon} size={20} />
                  </div>
                  <div className="settings-item-label">{item.label}</div>
                  <Icon name="chevron-right" size={18} color="#94a3b8" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="settings-section">
          <h3 className="settings-section-title">Account Actions</h3>
          <div className="settings-list">
            <button className="settings-item settings-item-danger" onClick={handleLogout}>
              <div className="settings-item-icon">
                <Icon name="logout" size={20} />
              </div>
              <div className="settings-item-label">Log Out</div>
            </button>
          </div>
        </div>
      </main>

      <div className="screen-footer">
        <BottomNav />
      </div>
    </div>
  )
}