import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'

const items = [
  { to: '/admin/dashboard', icon: 'home', label: 'Home' },
  { to: '/admin/orders', icon: 'bag', label: 'Orders' },
  { to: '/admin/customers', icon: 'users', label: 'Customers' },
  { to: '/admin/settings', icon: 'settings', label: 'Settings' },
]

export default function BottomNav() {
  const { pathname } = useLocation()
  const settingsPaths = [
    '/admin/settings',
    '/admin/manage-',
    '/admin/user-details',
    '/admin/add-',
    '/admin/edit-account',
    '/admin/security',
    '/admin/change-password',
    '/admin/application-settings',
    '/admin/disabled-accounts',
    '/admin/operating-hours',
    '/admin/store-settings',
    '/admin/edit-store-profile',
    '/admin/payment-settings',
  ]
  const activeSection = pathname.includes('order') ? 'Orders'
    : settingsPaths.some((path) => pathname.includes(path)) ? 'Settings'
      : pathname.includes('customer') ? 'Customers'
        : 'Home'

  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className={`nav-item${activeSection === item.label ? ' active' : ''}`}
          aria-current={activeSection === item.label ? 'page' : undefined}
        >
          <Icon name={item.icon} size={24} />
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  )
}
