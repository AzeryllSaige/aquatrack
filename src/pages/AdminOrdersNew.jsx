import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

const filters = ['All', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

export default function AdminOrdersNew() {
  const navigate = useNavigate()
  const { orders } = useSimulation()
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredOrders = orders.filter((order) => {
    const matchesFilter = activeFilter === 'All' || order.status === activeFilter
    const matchesSearch = !searchQuery || order.id.toLowerCase().includes(searchQuery.toLowerCase()) || order.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="screen">
      <div className="screen-header>
        <StatusBar />
        <header className="orders-header">
          <div className="orders-header-top">
            <div className="orders-title-group">
              <div className="orders-page-title">Orders</div>
              <div className="orders-page-sub">Manage all water delivery orders</div>
            </div>
          </div>
          <div className="search-bar">
            <Icon name="search" size={18} color="#94a3b8" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="filter-scroll">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </header>
      </div>

      <main className="screen-content">
        <div className="order-list">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="order-card-admin"
                onClick={() => navigate('/admin/order-details', { state: { order } })}
              >
                <div className="order-card-row">
                  <div className="order-card-icon">
                    <Icon name="cart" size={18} />
                  </div>
                  <div className="order-card-info">
                    <div className="order-card-id-row">
                      <div className="order-card-id">{order.id}</div>
                      <div className="order-card-amount">{order.amount}</div>
                    </div>
                    <div className="order-card-name">{order.name}</div>
                    <div className="order-card-time">
                      <Icon name="clock" size={12} color="#94a3b8" />
                      <span>{order.time}</span>
                    </div>
                  </div>
                  <div className="order-card-status">
                    <span className={`status-pill ${order.status.toLowerCase().replace(/ /g, '-')}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="order-card-footer">
                  <div className="order-card-meta">
                    <Icon name="droplet" size={12} color="#6b758c" />
                    <span>{order.items}</span>
                  </div>
                  <div className="order-card-meta">
                    <Icon name="bike" size={12} color="#6b758c" />
                    <span>{order.rider}</span>
                  </div>
                  <Icon name="chevron-right" size={16} color="#94a3b8" />
                </div>
              </div>
            ))
          ) : (
            <div className="order-list-empty">No orders found</div>
          )}
        </div>
      </main>

      <div className="screen-footer">
        <BottomNav />
      </div>
    </div>
  )
}
