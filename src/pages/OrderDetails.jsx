import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import StatusPickerModal from '../components/StatusPickerModal.jsx'

const orderItems = [
  { name: 'Purified Drinking Water', meta: '500ml • 6 pcs', price: '₱180.00' },
  { name: 'Mineral Water (Jug)', meta: '5L • 1 pc', price: '₱140.00' },
]

const progress = [
  { label: 'Order Received', time: 'Apr 24 • 3:20 PM', state: 'done' },
  { label: 'Preparing', time: 'Current Step', state: 'current' },
  { label: 'Out for Delivery', time: 'Pending', state: 'todo' },
  { label: 'Delivered', time: 'Pending', state: 'todo' },
]

export default function OrderDetails() {
  const navigate = useNavigate()
  const [status, setStatus] = useState('Preparing')
  const [showPicker, setShowPicker] = useState(false)
  const statuses = ['Preparing', 'Out for Delivery', 'Delivered']

  return (
    <div className="screen">
      <div className="screen-header">
        <StatusBar />
        <div className="od-header">
          <div className="od-header-left">
            <button className="back-btn" onClick={() => navigate('/orders')}>
              <Icon name="arrow-left" size={20} color="#0b6e99" />
            </button>
            <div className="od-title-group">
              <h1 className="od-title">Order Details</h1>
              <p className="od-id">Order #AQR-48920</p>
            </div>
          </div>
          <span className="od-status-pill">{status}</span>
        </div>
      </div>

      <div className="screen-content" style={{ padding: '20px' }}>
        <div className="od-summary-card" style={{ margin: '0 0 20px 0' }}>
          <div className="od-summary-row">
            <div className="od-date">
              <Icon name="calendar" size={16} color="#71849f" />
              <span>Apr 24, 2025 • 3:20 PM</span>
            </div>
            <div className="od-total">₱320.00 Total</div>
          </div>
          <div className="od-info-row">
            <div className="od-info-item">
              <div className="od-info-label">Distance</div>
              <div className="od-info-value">
                <Icon name="map-pin" size={14} color="#0b6e99" />
                <span>2.3 km away</span>
              </div>
            </div>
            <div className="od-info-item">
              <div className="od-info-label">Rider Assigned</div>
              <div className="od-info-value">
                <Icon name="bike" size={14} color="#71849f" />
                <span style={{ color: '#71849f' }}>Not Assigned</span>
              </div>
            </div>
          </div>
        </div>

        <div className="od-section" style={{ padding: 0, marginBottom: '20px' }}>
          <div className="od-section-header">
            <h3>Order Items</h3>
            <span className="od-item-count">2 items</span>
          </div>
          <div className="od-card">
            {orderItems.map((item, i) => (
              <div key={i} className="od-line-item">
                <div className="od-line-icon">
                  <Icon name="droplet" size={18} />
                </div>
                <div className="od-line-details">
                  <div className="od-line-name">{item.name}</div>
                  <div className="od-line-meta">{item.meta}</div>
                </div>
                <div className="od-line-price">{item.price}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="od-section" style={{ padding: 0, marginBottom: '20px' }}>
          <div className="od-section-header">
            <h3>Delivery Information</h3>
          </div>
          <div className="od-card od-del-info">
            <div className="od-del-row">
              <Icon name="user" size={16} color="#71849f" />
              <div className="od-del-text">
                <div className="od-del-name">Juan Dela Cruz</div>
              </div>
            </div>
            <div className="od-del-row">
              <Icon name="phone" size={16} color="#71849f" />
              <div className="od-del-text">
                <div className="od-del-phone">+63 912 345 6789</div>
              </div>
            </div>
            <div className="od-del-row">
              <Icon name="map-pin" size={16} color="#71849f" />
              <div className="od-del-text">
                <div className="od-del-address">
                  Block 12 Lot 8, Greenview Subdivision, Makati City, Metro Manila
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="od-section" style={{ padding: 0, paddingBottom: '20px' }}>
          <div className="od-section-header">
            <h3>Order Progress</h3>
          </div>
          <div className="od-card">
            <div className="ds-body" style={{ padding: 0 }}>
              <div className="progress-card" style={{ boxShadow: 'none', padding: 0 }}>
                {progress.map((p, i) => (
                  <div key={i} className="tl-row">
                    <div className="tl-rail">
                      <div className={`tl-dot ${p.state}`}>
                        {p.state === 'done' && <Icon name="check" size={16} color="#fff" strokeWidth={3} />}
                        {p.state === 'current' && <span className="tl-inner" />}
                      </div>
                      {i < progress.length - 1 && <div className={`tl-line ${p.state === 'done' ? 'done' : ''}`} />}
                    </div>
                    <div className={`tl-text ${p.state}`}>
                      <div className="tl-title">{p.label}</div>
                      <div className="tl-desc">{p.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="screen-footer" style={{ padding: '20px' }}>
        <button
          className="od-status-btn"
          onClick={() => setShowPicker(true)}
        >
          Update Status
        </button>
      </div>

      {showPicker && (
        <StatusPickerModal
          current={status}
          onPick={(s) => { setStatus(s); setShowPicker(false) }}
          onClose={() => setShowPicker(false)}
        />
      )}
    </div>
  )
}