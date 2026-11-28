import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function AdminCustomerDetails() {
  const location = useLocation()
  const navigate = useNavigate()
  const { customers } = useSimulation()
  const customer = location.state?.customer || customers[0]

  const handleBack = () => {
    navigate(-1)
  }

  return (
    <div className="screen">
      <div className="screen-header">
        <StatusBar />
        <header className="customer-details-header">
          <div className="customer-details-header-left">
            <div className="back-btn" onClick={handleBack}>
              <Icon name="arrow-left" size={18} />
            </div>
            <div className="customer-details-title-group">
              <div className="customer-details-title">Customer Details</div>
              <div className="customer-details-id">Customer ID: {customer.id}</div>
            </div>
          </div>
          <div className="customer-details-header-right">
            <div className={`status-pill ${customer.status.toLowerCase().replace(/ /g, '-')}`}>
              {customer.status}
            </div>
          </div>
        </header>
      </div>

      <main className="screen-content">
        <div className="customer-info-grid">
          <div className="customer-info-card">
            <div className="customer-info-card-header">
              <div className="customer-info-card-icon">
                <Icon name="user" size={24} />
              </div>
              <div className="customer-info-card-title">Personal Information</div>
            </div>
            <div className="customer-info-card-content">
              <div className="customer-info-item">
                <div className="customer-info-label">Name</div>
                <div className="customer-info-value">{customer.name}</div>
              </div>
              <div className="customer-info-item">
                <div className="customer-info-label">Customer ID</div>
                <div className="customer-info-value">{customer.id}</div>
              </div>
              <div className="customer-info-item">
                <div className="customer-info-label">Phone</div>
                <div className="customer-info-value">{customer.phone}</div>
              </div>
              <div className="customer-info-item">
                <div className="customer-info-label">Email</div>
                <div className="customer-info-value">{customer.email}</div>
              </div>
            </div>
          </div>

          <div className="customer-info-card">
            <div className="customer-info-card-header">
              <div className="customer-info-card-icon">
                <Icon name="mail" size={24} />
              </div>
              <div className="customer-info-card-title">Account Details</div>
            </div>
            <div className="customer-info-card-content">
              <div className="customer-info-item">
                <div className="customer-info-label">Membership Tier</div>
                <div className="customer-info-value">{customer.membershipTier}</div>
              </div>
              <div className="customer-info-item">
                <div className="customer-info-label">Loyalty Points</div>
                <div className="customer-info-value">{customer.loyaltyPoints}</div>
              </div>
              <div className="customer-info-item">
                <div className="customer-info-label">Member Since</div>
                <div className="customer-info-value">{customer.joinDate}</div>
              </div>
              <div className="customer-info-item">
                <div className="customer-info-label">Total Orders</div>
                <div className="customer-info-value">{customer.totalOrders}</div>
              </div>
              <div className="customer-info-item">
                <div className="customer-info-label">Total Spent</div>
                <div className="customer-info-value">{customer.totalSpent}</div>
              </div>
            </div>
          </div>

          <div className="customer-info-card">
            <div className="customer-info-card-header">
              <div className="customer-info-card-icon">
                <Icon name="phone" size={24} />
              </div>
              <div className="customer-info-card-title">Contact Preferences</div>
            </div>
            <div className="customer-info-card-content">
              <div className="customer-info-item">
                <Icon
                  name={customer.notifications.sms ? 'check' : 'x'}
                  size={12}
                  color={customer.notifications.sms ? 'var(--green)' : '#6b758c'}
                />
                <span>SMS Notifications</span>
              </div>
              <div className="customer-info-item">
                <Icon
                  name={customer.notifications.email ? 'check' : 'x'}
                  size={12}
                  color={customer.notifications.email ? 'var(--green)' : '#6b758c'}
                />
                <span>Email Notifications</span>
              </div>
              <div className="customer-info-item">
                <Icon
                  name={customer.notifications.push ? 'check' : 'x'}
                  size={12}
                  color={customer.notifications.push ? 'var(--green)' : '#6b758c'}
                />
                <span>Push Notifications</span>
              </div>
            </div>
          </div>
        </div>

        <div className="customer-info-card" style={{ marginTop: '24px' }}>
          <div className="customer-info-card-header">
            <div className="customer-info-card-icon">
              <Icon name="history" size={24} />
            </div>
            <div className="customer-info-card-title">Order History</div>
          </div>
          <div className="customer-info-card-content">
            {customer.lastOrder ? (
              <div className="order-history-item">
                <div className="order-history-id">#{customer.lastOrder.split(' - ')[0]}</div>
                <div className="order-history-date">{customer.lastOrder.split(' - ')[1]}</div>
                <div className="order-history-amount">{customer.lastOrder.split(' - ').slice(-1)[0]}</div>
              </div>
            ) : (
              <div className="order-history-item empty">No order history</div>
            )}
          </div>
        </div>
      </main>

      <div className="screen-footer">
        <BottomNav />
      </div>
    </div>
  )
}