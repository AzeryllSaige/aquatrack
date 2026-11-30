import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'
import { countOrderItems, formatCurrency, formatOrderStatus, formatOrderTime } from '../services/simulationRepository.js'

const filters = ['All', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']

export default function AdminOrders() {
  const navigate = useNavigate()
  const location = useLocation()
  const { orders, customers } = useSimulation()
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const customersById = Object.fromEntries(customers.map((customer) => [customer.id, customer]))

  const filteredOrders = useMemo(() => orders.filter((order) => {
    const statusMatches = activeFilter === 'All' || formatOrderStatus(order.status) === activeFilter
    const customerName = customersById[order.customerId]?.name ?? ''
    const query = searchQuery.trim().toLowerCase()
    const searchMatches = !query || order.id.toLowerCase().includes(query) || customerName.toLowerCase().includes(query)
    return statusMatches && searchMatches
  }), [activeFilter, customersById, orders, searchQuery])

  const backTo = location.pathname.startsWith('/admin') ? '/admin/dashboard' : '/home'

  return (
    <div className="screen figma-screen">
      <div className="screen-header figma-header">
        <StatusBar />
        <header className="figma-list-header">
          <div className="figma-page-heading">
            <button type="button" className="figma-back-button" onClick={() => navigate(backTo)} aria-label="Back">
              <Icon name="arrow-left" size={17} />
            </button>
            <div>
              <h1>Orders</h1>
              <p>Manage and track all customer orders.</p>
            </div>
          </div>
          <label className="figma-search">
            <Icon name="search" size={17} />
            <input
              type="search"
              placeholder="Search order number, customer name..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Search order number or customer name"
            />
          </label>
          <div className="figma-filter-row" role="group" aria-label="Filter orders">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={`figma-filter-chip${activeFilter === filter ? ' active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </header>
      </div>

      <main className="screen-content figma-content figma-orders-content">
        <div className="figma-orders-list">
          {filteredOrders.length ? filteredOrders.map((order) => {
            const customer = customersById[order.customerId]
            return (
              <button
                type="button"
                key={order.id}
                className="figma-order-card"
                onClick={() => navigate('/admin/order-details', { state: { orderId: order.id } })}
              >
                <span className="figma-order-icon"><Icon name="bag" size={18} /></span>
                <span className="figma-order-main">
                  <span className="figma-order-card-top">
                    <strong>#{order.id}</strong>
                    <span className="figma-order-total">{formatCurrency(order.totalAmount)}</span>
                  </span>
                  <span className="figma-order-customer">{customer?.name ?? 'Customer'}</span>
                  <small className="figma-order-time"><Icon name="clock" size={10} /> Today, {formatOrderTime(order.placedAt)}</small>
                  <span className="figma-order-meta">
                    <span><Icon name="cart" size={11} /> {countOrderItems(order)} {countOrderItems(order) === 1 ? 'item' : 'items'}</span>
                    <span><Icon name="map-pin" size={11} /> {order.distanceKm.toFixed(1)} km</span>
                  </span>
                </span>
                <span className="figma-order-card-trailing">
                  <span className={`figma-status-pill ${order.status.replaceAll('_', '-')}`}>{formatOrderStatus(order.status)}</span>
                  <Icon name="chevron-right" size={15} />
                </span>
              </button>
            )
          }) : <div className="figma-empty">No orders found</div>}
        </div>
      </main>

      <div className="screen-footer"><BottomNav /></div>
    </div>
  )
}
