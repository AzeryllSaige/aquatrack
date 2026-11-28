import { NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'

const items = [
  { to: '/home', icon: 'home', label: 'Home' },
  { to: '/orders', icon: 'list', label: 'Orders' },
  { to: '/customers', icon: 'users', label: 'Customers' },
  { to: '/settings', icon: 'settings', label: 'Settings' },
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
