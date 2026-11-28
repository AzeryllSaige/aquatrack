import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function Home() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { orders } = useSimulation()
  const firstName = user?.name?.split(' ')[0] || 'Admin'

  const totalOrders = orders.length
  const activeCustomers = new Set(orders.map(o => o.name)).size
  const onDelivery = orders.filter(o => o.status === 'Out for Delivery').length
  const completed = orders.filter(o => o.status === 'Delivered').length

  const stats = [
    { label: 'Total Orders', value: totalOrders, change: '↑ 12%', color: 'blue', icon: 'cart' },
    { label: 'Active Customers', value: activeCustomers, change: '↑ 8%', color: 'green', icon: 'users' },
    { label: 'On Delivery', value: onDelivery, change: '↑ 5%', color: 'purple', icon: 'bike' },
    { label: 'Completed', value: completed, change: '↑ 10%', color: 'amber', icon: 'star' },
  ]

  const recentOrders = orders.slice(0, 5)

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
              <div className="admin-brand-tag">Admin Dashboard</div>
            </div>
          </div>
          <div className="admin-greet">
            <div className="admin-greet-name">Good morning, {firstName}!</div>
            <div className="admin-greet-sub">Here's what's happening with your deliveries today.</div>
          </div>
        </header>
      </div>

      <main className="screen-content">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className={`stat-card ${stat.color}`}>
              <div className="stat-icon-wrapper">
                <Icon name={stat.icon} size={14} />
              </div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-change">
                {stat.change}
                <span className="stat-vs">vs. yesterday</span>
              </div>
            </div>
          ))}
        </div>

        <div className="recent-orders-card">
          <div className="recent-orders-header">
            <h3>Recent Orders</h3>
            <Link to="/admin/orders">View All</Link>
          </div>

          <div className="order-list-mini">
            {recentOrders.map((order) => (
              <div key={order.id} className="order-item" onClick={() => navigate('/admin/order-details', { state: { order } })}>
                <div className="order-item-icon">
                  <Icon name="cart" size={18} />
                </div>
                <div className="order-item-details">
                  <div className="order-item-id">{order.id}</div>
                  <div className="order-item-name">{order.name}</div>
                  <div className="order-item-time">
                    <Icon name="clock" size={10} color="#94a3b8" />
                    <span>{order.time}</span>
                  </div>
                </div>
                <div className="order-item-status">
                  <span className={`status-pill ${order.status.toLowerCase().replace(/ /g, '-')}`}>
                    {order.status}
                  </span>
                  <div className="order-item-amount">{order.amount}</div>
                  <Icon name="chevron-right" size={14} className="chevron-right" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <div className="screen-footer">
        <BottomNav />
      </div>
    </div>
  )
}