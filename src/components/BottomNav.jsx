import { NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'

const items = [
  { to: '/admin/dashboard', icon: 'home', label: 'Home' },
  { to: '/admin/orders', icon: 'list', label: 'Orders' },
  { to: '/admin/customers', icon: 'users', label: 'Customers' },
  { to: '/admin/settings', icon: 'settings', label: 'Settings' },
]

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <Icon name={item.icon} size={24} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
