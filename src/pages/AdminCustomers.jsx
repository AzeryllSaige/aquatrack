import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function AdminCustomers() {
  const navigate = useNavigate()
  const { customers } = useSimulation()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = !searchQuery ||
      customer.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      customer.email.toLowerCase().includes(searchQuery)
    return matchesSearch
  })

  return (
    <div className="screen">
      <div className="screen-header">
        <StatusBar />
        <header className="customers-header">
          <div className="customers-header-top">
            <div className="customers-title-group">
              <div className="customers-page-title">Customers</div>
              <div className="customers-page-sub">Manage all customer accounts</div>
            </div>
          </div>
          <div className="search-bar">
            <Icon name="search" size={18} color="#94a3b8" />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>
      </div>

      <main className="screen-content">
        <div className="customer-list">
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map((customer) => (
              <div
                key={customer.id}
                className="customer-card-admin"
                onClick={() => navigate('/admin/customer-details', { state: { customer } })}
              >
                <div className="customer-card-row">
                  <div className="customer-card-avatar">
                    <Icon name="user" size={20} />
                  </div>
                  <div className="customer-card-info">
                    <div className="customer-card-id-row">
                      <div className="customer-card-name">{customer.name}</div>
                      <div className="customer-card-id">{customer.id}</div>
                    </div>
                    <div className="customer-card-contact">
                      <Icon name="phone" size={12} color="#94a3b8" />
                      <span>{customer.phone}</span>
                    </div>
                    <div className="customer-card-contact">
                      <Icon name="mail" size={12} color="#94a3b8" />
                      <span>{customer.email}</span>
                    </div>
                  </div>
                  <div className="customer-card-status">
                    <span className={`status-pill ${customer.status.toLowerCase()}`}>
                      {customer.status}
                    </span>
                  </div>
                </div>
                <div className="customer-card-footer">
                  <div className="customer-card-meta">
                    <Icon name="cart" size={12} color="#6b758c" />
                    <span>{customer.orders} orders</span>
                  </div>
                  <div className="customer-card-meta">
                    <Icon name="droplet" size={12} color="#6b758c" />
                    <span>{customer.totalSpent}</span>
                  </div>
                  <Icon name="chevron-right" size={16} color="#94a3b8" />
                </div>
              </div>
            ))
          ) : (
            <div className="customer-list-empty">No customers found</div>
          )}
        </div>
      </main>

      <div className="screen-footer">
        <BottomNav />
      </div>
    </div>
  )
}