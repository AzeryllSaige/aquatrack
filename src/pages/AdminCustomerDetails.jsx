import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'
import { formatCurrency, formatOrderDateTime, formatOrderStatus } from '../services/simulationRepository.js'

export default function AdminCustomerDetails() {
  const location = useLocation()
  const navigate = useNavigate()
  const { customers, orders } = useSimulation()
  const customerId = location.state?.customerId ?? location.state?.customer?.id
  const customer = customers.find((item) => item.id === customerId) ?? customers[0]

  if (!customer) {
    return (
      <div className="screen figma-screen">
        <div className="screen-header figma-header"><StatusBar /></div>
        <main className="screen-content figma-content"><p className="figma-empty">No customer is available.</p></main>
        <div className="screen-footer"><BottomNav /></div>
      </div>
    )
  }

  const customerOrders = orders.filter((order) => order.customerId === customer.id)
  const totalSpent = customerOrders.reduce((total, order) => total + order.totalAmount, 0)

  return (
    <div className="screen figma-screen">
      <div className="screen-header figma-header">
        <StatusBar />
        <header className="figma-detail-header figma-customer-detail-header">
          <div className="figma-page-heading">
            <button type="button" className="figma-back-button" onClick={() => navigate(-1)} aria-label="Go back">
              <Icon name="arrow-left" size={17} />
            </button>
            <div><h1>Customer Details</h1></div>
          </div>
        </header>
      </div>
      <main className="screen-content figma-content figma-customer-detail-content">
        <section className="figma-customer-profile">
          <span className="figma-profile-avatar"><Icon name="user" size={27} /></span>
          <h2>{customer.name}</h2>
          <span className="figma-customer-active">{customer.status === 'active' ? 'Active' : 'Inactive'}</span>
          <div className="figma-customer-contact">
            <p><span><Icon name="phone" size={14} /></span>{customer.phone}</p>
            <p><span><Icon name="mail" size={14} /></span>{customer.email}</p>
          </div>
          <div className="figma-customer-totals">
            <div><strong>{customerOrders.length} Orders</strong><small>Total Orders</small></div>
            <div><strong>{formatCurrency(totalSpent)}</strong><small>Total Spent</small></div>
          </div>
        </section>

        <section className="figma-customer-history">
          <h2>Order History</h2>
          {customerOrders.length ? customerOrders.map((order) => (
            <button
              type="button"
              key={order.id}
              className="figma-history-order"
              onClick={() => navigate('/admin/order-details', { state: { orderId: order.id } })}
            >
              <span className="figma-order-icon"><Icon name="bag" size={16} /></span>
              <span><strong>Order #{order.id}</strong><small>{formatOrderDateTime(order.placedAt).split(' • ')[0]}</small></span>
              <span className="figma-history-total"><strong>{formatCurrency(order.totalAmount)}</strong><small>{formatOrderStatus(order.status)}</small></span>
            </button>
          )) : <div className="figma-empty">No orders yet</div>}
          <button type="button" className="figma-view-all" onClick={() => navigate('/admin/orders')}>
            View All Orders <Icon name="chevron-right" size={15} />
          </button>
        </section>

        <section className="figma-customer-info-card">
          <h2>Customer Information</h2>
          <div><span><Icon name="calendar" size={14} /></span><small>Member Since<strong>{new Date(customer.createdAt).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}</strong></small></div>
          <div><span><Icon name="user" size={14} /></span><small>Customer Type<strong>Regular</strong></small></div>
        </section>
      </main>
      <div className="screen-footer"><BottomNav /></div>
    </div>
  )
}
