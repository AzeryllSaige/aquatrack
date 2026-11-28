import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function OrderDetails() {
  const location = useLocation()
  const navigate = useNavigate()
  const { orders, customers } = useSimulation()
  const order = location.state?.order || orders[0]
  const customer = customers.find(c => c.name === order.name)

  const handleBack = () => {
    navigate(-1)
  }

  // Determine status icon
  const statusIconMap = {
    'Placed': 'cart',
    'Preparing': 'package',
    'Out for Delivery': 'truck',
    'Delivered': 'check-circle',
    'Cancelled': 'x-circle'
  }

  return (
    <div className="screen">
      <div className="screen-header">
        <StatusBar />
        <header className="order-details-header">
          <div className="order-details-header-left">
            <div className="back-btn" onClick={handleBack}>
              <Icon name="arrow-left" size={18} />
            </div>
            <div className="order-details-title-group">
              <div className="order-details-title">Order Details</div>
              <div className="order-details-id">Order ID: {order.id}</div>
            </div>
          </div>
          <div className="order-details-header-right">
            <span className={`status-pill ${order.status.toLowerCase().replace(/ /g, '-')}`}>
              {order.status}
            </span>
          </div>
        </header>
      </div>

      <main className="screen-content">
        <div className="order-info-row">
          <div className="order-info-label">Customer</div>
          <div className="order-info-value">
            <div className="order-info-item">
              <div className="order-info-label">Name</div>
              <div className="order-info-value">{order.name}</div>
            </div>
            <div className="order-info-item">
              <div className="order-info-label">Phone</div>
              <div className="order-info-value">{customer?.phone || 'N/A'}</div>
            </div>
            <div className="order-info-item">
              <div className="order-info-label">Email</div>
              <div className="order-info-value">{customer?.email || 'N/A'}</div>
            </div>
          </div>
        </div>

        <div className="order-info-row">
          <div className="order-info-label">Address</div>
          <div className="order-info-value">
            <div className="order-info-item">
              <div className="order-info-label">Address</div>
              <div className="order-info-value">{order.address}</div>
            </div>
            <div className="order-info-item">
              <div className="order-info-label">Rider</div>
              <div className="order-info-value">{order.rider}</div>
            </div>
          </div>
        </div>

        <div className="order-info-row">
          <div className="order-info-label">Items</div>
          <div className="order-info-value">
            <div className="order-info-item">
              <div className="order-info-label">{order.items}</div>
              <div className="order-info-value">{order.amount}</div>
            </div>
          </div>
        </div>

        <div className="order-info-row">
          <div className="order-info-label">Status</div>
          <div className="order-info-value">
            <Icon name={statusIconMap[order.status] || 'cart'} size={16} />
            <div className="order-info-value">{order.status}</div>
          </div>
        </div>

        <div className="order-info-row">
          <div className="order-info-label">Order Time</div>
          <div className="order-info-value">
            <div className="order-info-item">
              <div className="order-info-label">Placed</div>
              <div className="order-info-value">{order.time}</div>
            </div>
            <div className="order-info-item">
              <div className="order-info-label">Status</div>
              <div className="order-info-value">{order.status}</div>
            </div>
          </div>
        </div>

        <div className="order-info-row">
          <div className="order-info-label">Delivery Progress</div>
          <div className="order-info-value">
            <div className="progress-timeline">
              <div className={`progress-step ${['Placed', 'Preparing', 'Out for Delivery', 'Delivered'].indexOf(order.status) >= 0 ? 'completed' : ''}`}>
                <div className="progress-dot"></div>
                <div className="progress-label">Placed</div>
              </div>
              <div className={`progress-step ${['Preparing', 'Out for Delivery', 'Delivered'].indexOf(order.status) >= 0 ? 'completed' : ''} ${order.status === 'Preparing' ? 'current' : ''}`}>
                <div className="progress-dot"></div>
                <div className="progress-label">Preparing</div>
              </div>
              <div className={`progress-step ${['Out for Delivery', 'Delivered'].indexOf(order.status) >= 0 ? 'completed' : ''} ${order.status === 'Out for Delivery' ? 'current' : ''}`}>
                <div className="progress-dot"></div>
                <div className="progress-label">Out for Delivery</div>
              </div>
              <div className={`progress-step ${order.status === 'Delivered' ? 'completed current' : ''}`}>
                <div className="progress-dot"></div>
                <div className="progress-label">Delivered</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="screen-footer">
        <BottomNav />
      </div>
    </div>
  )
}