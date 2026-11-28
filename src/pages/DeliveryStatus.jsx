import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'

const orders = [
  { id: '#AQR-48920', name: 'Juan Dela Cruz', time: 'Today, 3:20 PM', status: 'Preparing', amount: '₱ 320.00', items: '2 items', distance: '2.3 km' },
  { id: '#AQR-48919', name: 'Maria Santos', time: 'Today, 2:45 PM', status: 'Out for Delivery', amount: '₱ 560.00', items: '1 item', distance: '1.8 km' },
  { id: '#AQR-48918', name: 'Rafael Reyes', time: 'Today, 2:30 PM', status: 'Preparing', amount: '₱ 450.00', items: '3 items', distance: '4.2 km' },
  { id: '#AQR-48917', name: 'Ana Lopez', time: 'Today, 1:50 PM', status: 'Placed', amount: '₱ 280.00', items: '1 item', distance: '3.5 km' },
  { id: '#AQR-48916', name: 'Carlos Mendoza', time: 'Today, 1:20 PM', status: 'Delivered', amount: '₱ 390.00', items: '2 items', distance: '5.1 km' },
  { id: '#AQR-48915', name: 'Sophie Garcia', time: 'Today, 12:40 PM', status: 'Cancelled', amount: '₱ 220.00', items: '1 item', distance: '0.8 km' },
]

const filters = ['All', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']

export default function DeliveryStatus() {
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filteredOrders = orders.filter(order => {
    const matchesFilter = activeFilter === 'All' || order.status === activeFilter
    const matchesSearch = order.id.toLowerCase().includes(search.toLowerCase()) ||
                          order.name.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="screen">
      <div className="screen-header">
        <StatusBar />
        <div className="orders-header">
          <div className="orders-header-top">
            <button className="icon-btn" onClick={() => navigate('/home')}>
              <Icon name="arrow-left" size={20} color="#0b6e99" />
            </button>
            <div className="orders-title-group">
              <h1 className="orders-page-title">Orders</h1>
              <p className="orders-page-sub">Manage and track all customer orders.</p>
            </div>
          </div>

          <div className="search-bar">
            <Icon name="search" size={18} color="#71849f" />
            <input
              type="text"
              placeholder="Search order number, customer name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-scroll">
            {filters.map(filter => (
              <button
                key={filter}
                className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="screen-content">
        <div className="order-list">
          {filteredOrders.map((order) => (
            <div key={order.id} className="order-card-admin" onClick={() => navigate('/order-details')}>
              <div className="order-card-row">
                <div className="order-card-icon">
                  <Icon name="cart" size={20} color="#0b6e99" />
                </div>
                <div className="order-card-info">
                  <div className="order-card-id-row">
                    <span className="order-card-id">{order.id}</span>
                    <span className="order-card-amount">{order.amount}</span>
                  </div>
                  <div className="order-card-name">{order.name}</div>
                  <div className="order-card-time">
                    <Icon name="clock" size={12} color="#71849f" />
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
                  <Icon name="shopping-bag" size={14} color="#71849f" />
                  <span>{order.items}</span>
                </div>
                <div className="order-card-meta">
                  <Icon name="map-pin" size={14} color="#71849f" />
                  <span>{order.distance}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="screen-footer">
        <BottomNav />
      </div>
    </div>
  )
}
