import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'
import { formatOrderDateTime } from '../services/simulationRepository.js'

export default function AdminCustomers() {
  const navigate = useNavigate()
  const { customers, orders } = useSimulation()
  const [searchQuery, setSearchQuery] = useState('')

  const visibleCustomers = useMemo(() => customers.filter((customer) => {
    const query = searchQuery.trim().toLowerCase()
    return !query || [customer.name, customer.phone, customer.email].some((value) => value.toLowerCase().includes(query))
  }), [customers, searchQuery])

  return (
    <div className="screen figma-screen">
      <div className="screen-header figma-header">
        <StatusBar />
        <header className="figma-customers-header">
          <div className="figma-customers-title">
            <h1>Customers</h1>
            <p>Manage your customer base.</p>
          </div>
          <label className="figma-search">
            <Icon name="search" size={17} />
            <input
              type="search"
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Search customers"
            />
          </label>
          <button type="button" className="figma-filter-chip active">All</button>
        </header>
      </div>
      <main className="screen-content figma-content figma-customers-content">
        <div className="figma-customer-list">
          {visibleCustomers.length ? visibleCustomers.map((customer) => {
            const customerOrders = orders.filter((order) => order.customerId === customer.id)
            const latestOrder = customerOrders[0]
            return (
              <button
                type="button"
                key={customer.id}
                className="figma-customer-row"
                onClick={() => navigate('/admin/customer-details', { state: { customerId: customer.id } })}
              >
                <span className="figma-customer-avatar"><Icon name="user" size={20} /></span>
                <span className="figma-customer-copy">
                  <strong>{customer.name}</strong>
                  <small><Icon name="phone" size={11} /> {customer.phone}</small>
                  <small><Icon name="mail" size={11} /> {customer.email}</small>
                  <em>{customer.status === 'active' ? 'Active' : 'Inactive'}</em>
                </span>
                <span className="figma-customer-stats">
                  <strong><Icon name="bag" size={12} /> {customerOrders.length} {customerOrders.length === 1 ? 'order' : 'orders'}</strong>
                  <small>Last order</small>
                  <small>{latestOrder ? formatOrderDateTime(latestOrder.placedAt).split(' • ')[0] : 'No orders yet'}</small>
                </span>
                <Icon name="chevron-right" size={14} className="figma-row-chevron" />
              </button>
            )
          }) : <div className="figma-empty">No customers found</div>}
        </div>
      </main>
      <div className="screen-footer"><BottomNav /></div>
    </div>
  )
}
