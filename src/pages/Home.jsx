import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'
import { formatCurrency, formatOrderStatus, formatOrderTime } from '../services/simulationRepository.js'

export default function Home() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { orders, customers, dashboardMetrics } = useSimulation()
  const firstName = user?.name?.split(' ')[0] || 'Admin'
  const deliveredOrders = orders.filter((order) => order.status === 'delivered')
  const stats = [
    { label: 'Total Orders', value: dashboardMetrics?.totalOrders ?? orders.length, change: dashboardMetrics?.changePercent?.totalOrders ?? 0, color: 'blue', icon: 'bag' },
    { label: 'Active Customers', value: dashboardMetrics?.activeCustomers ?? customers.length, change: dashboardMetrics?.changePercent?.activeCustomers ?? 0, color: 'green', icon: 'users' },
    { label: 'On Delivery', value: dashboardMetrics?.onDelivery ?? orders.filter((order) => order.status === 'out_for_delivery').length, change: dashboardMetrics?.changePercent?.onDelivery ?? 0, color: 'purple', icon: 'truck' },
    { label: 'Completed', value: dashboardMetrics?.completed ?? deliveredOrders.length, change: dashboardMetrics?.changePercent?.completed ?? 0, color: 'amber', icon: 'check' },
  ]
  const recentOrders = orders.slice(0, 5)
  const customersById = Object.fromEntries(customers.map((customer) => [customer.id, customer]))

  return (
    <div className="screen figma-screen">
      <div className="screen-header figma-header">
        <StatusBar />
        <header className="figma-home-header">
          <div className="figma-brand">
            <div className="figma-brand-icon"><Icon name="droplet" size={19} color="#fff" /></div>
            <div>
              <div className="figma-brand-name">AquaTrack</div>
              <div className="figma-brand-sub">Admin Dashboard</div>
            </div>
          </div>
          <h1>Good morning, {firstName}!</h1>
          <p>Here&apos;s what&apos;s happening with your deliveries today.</p>
        </header>
      </div>

      <main className="screen-content figma-content figma-home-content">
        <section className="figma-stats-grid" aria-label="Delivery summary">
          {stats.map((stat) => (
            <article key={stat.label} className={`figma-stat-card ${stat.color}`}>
              <span className="figma-stat-icon"><Icon name={stat.icon} size={15} /></span>
              <span className="figma-stat-label">{stat.label}</span>
              <strong className="figma-stat-value">{stat.value}</strong>
              <span className="figma-stat-change">↑ {stat.change}%</span>
              <span className="figma-stat-caption">vs. yesterday</span>
            </article>
          ))}
        </section>

        <section className="figma-recent-card">
          <div className="figma-section-heading">
            <h2>Recent Orders</h2>
            <Link to="/admin/orders">View All</Link>
          </div>
          <div className="figma-recent-list">
            {recentOrders.map((order) => {
              const customer = customersById[order.customerId]
              return (
                <button
                  type="button"
                  key={order.id}
                  className="figma-recent-order"
                  onClick={() => navigate('/admin/order-details', { state: { orderId: order.id } })}
                >
                  <span className="figma-order-icon"><Icon name="bag" size={17} /></span>
                  <span className="figma-order-copy">
                    <strong>#{order.id}</strong>
                    <span>{customer?.name ?? 'Customer'}</span>
                    <small><Icon name="clock" size={10} /> {formatOrderTime(order.placedAt)}</small>
                  </span>
                  <span className="figma-recent-trailing">
                    <span className={`figma-status-pill ${order.status.replaceAll('_', '-')}`}>{formatOrderStatus(order.status)}</span>
                    <strong>{formatCurrency(order.totalAmount)}</strong>
                    <Icon name="chevron-right" size={13} />
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      </main>

      <div className="screen-footer"><BottomNav /></div>
    </div>
  )
}
