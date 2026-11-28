import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function ManageUsers() {
  const { customers } = useSimulation()
  const [searchQuery, setSearchQuery] = useState('')

  const users = customers.map((customer) => ({
    id: customer.id,
    name: customer.name,
    role: 'Customer',
    status: customer.status,
    email: customer.email,
    phone: customer.phone,
  }))

  const filteredUsers = users.filter((user) =>
    !searchQuery ||
    user.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="screen">
      <div className="screen-header">
        <StatusBar />
        <header className="manage-users-header">
          <div className="manage-users-header-top">
            <div className="manage-users-title-group">
              <div className="manage-users-page-title">Manage Users</div>
              <div className="manage-users-page-sub">Manage all user accounts</div>
            </div>
          </div>
          <div className="search-bar">
            <Icon name="search" size={18} color="#94a3b8" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>
      </div>

      <main className="screen-content">
        <div className="user-list">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <div key={user.id} className="user-card-admin">
                <div className="user-card-row">
                  <div className="user-card-avatar">
                    <Icon name="user" size={20} />
                  </div>
                  <div className="user-card-info">
                    <div className="user-card-id-row">
                      <div className="user-card-name">{user.name}</div>
                      <div className="user-card-id">{user.id}</div>
                    </div>
                    <div className="user-card-contact">
                      <Icon name="mail" size={12} color="#94a3b8" />
                      <span>{user.email}</span>
                    </div>
                    <div className="user-card-contact">
                      <Icon name="phone" size={12} color="#94a3b8" />
                      <span>{user.phone}</span>
                    </div>
                  </div>
                  <div className="user-card-status">
                    <span className={`status-pill ${user.status.toLowerCase()}`}>
                      {user.status}
                    </span>
                    <div className="user-card-role">{user.role}</div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="user-list-empty">No users found</div>
          )}
        </div>
      </main>

      <div className="screen-footer">
        <BottomNav />
      </div>
    </div>
  )
}