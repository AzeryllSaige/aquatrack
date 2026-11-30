import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import StatusPickerModal from '../components/StatusPickerModal.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'
import { countOrderItems, formatCurrency, formatOrderDateTime, formatOrderStatus } from '../services/simulationRepository.js'

const progressSteps = ['Order Received', 'Preparing', 'Out for Delivery', 'Delivered']
const statusStep = { placed: 0, preparing: 1, out_for_delivery: 2, delivered: 3 }

export default function OrderDetails() {
  const location = useLocation()
  const navigate = useNavigate()
  const { orders, customers, riders, updateOrderStatus } = useSimulation()
  const [showStatusPicker, setShowStatusPicker] = useState(false)
  const orderId = location.state?.orderId ?? location.state?.order?.id
  const order = orders.find((item) => item.id === orderId) ?? orders[0]

  if (!order) {
    return (
      <div className="screen figma-screen">
        <div className="screen-header figma-header"><StatusBar /></div>
        <main className="screen-content figma-content"><p className="figma-empty">No order is available.</p></main>
      </div>
    )
  }

  const customer = customers.find((item) => item.id === order.customerId)
  const rider = riders.find((item) => item.id === order.assignedRiderId)
  const isTerminal = ['delivered', 'cancelled'].includes(order.status)
  const currentStep = statusStep[order.status] ?? -1

  const handleStatusPick = (status) => {
    updateOrderStatus(order.id, status)
    setShowStatusPicker(false)
  }

  return (
    <div className="screen figma-screen">
      <div className="screen-header figma-header">
        <StatusBar />
        <header className="figma-detail-header">
          <div className="figma-page-heading">
            <button type="button" className="figma-back-button" onClick={() => navigate(-1)} aria-label="Go back">
              <Icon name="arrow-left" size={17} />
            </button>
            <div>
              <h1>Order Details</h1>
              <p>Order #{order.id}</p>
            </div>
          </div>
          <span className={`figma-detail-status ${order.status.replaceAll('_', '-')}`}>
            {formatOrderStatus(order.status)}
          </span>
        </header>
      </div>

      <main className="screen-content figma-content figma-detail-content">
        {order.status === 'cancelled' && (
          <section className="figma-cancel-notice">
            <span><Icon name="x" size={15} /></span>
            <div>
              <strong>This order has been cancelled</strong>
              <p>Cancelled on {formatOrderDateTime(order.placedAt)}. Your customer has been notified of the update.</p>
            </div>
          </section>
        )}

        <section className="figma-summary-card">
          <div className="figma-summary-top">
            <span><Icon name="calendar" size={14} /> {formatOrderDateTime(order.placedAt)}</span>
            <strong>{formatCurrency(order.totalAmount)} Total</strong>
          </div>
          <div className="figma-summary-bottom">
            <div>
              <small>Distance</small>
              <strong><Icon name="map-pin" size={12} /> {order.distanceKm.toFixed(1)} km away</strong>
            </div>
            <div>
              <small>Rider Assigned</small>
              <strong><Icon name="bike" size={12} /> {rider?.name ?? 'Not Assigned'}</strong>
            </div>
          </div>
        </section>

        <section className="figma-detail-section">
          <div className="figma-detail-section-heading">
            <h2>Order Items</h2>
            <span>{countOrderItems(order)} {countOrderItems(order) === 1 ? 'item' : 'items'}</span>
          </div>
          <div className="figma-detail-card figma-items-card">
            {order.items.map((item) => (
              <div className="figma-line-item" key={item.id}>
                <span className="figma-product-icon"><Icon name="droplet" size={17} /></span>
                <span className="figma-line-copy">
                  <strong>{item.name}</strong>
                  <small>{item.variant}</small>
                </span>
                <strong className="figma-line-price">{formatCurrency(item.lineTotal)}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="figma-detail-section">
          <div className="figma-detail-card figma-delivery-card">
            <h2>Delivery Information</h2>
            <p><Icon name="user" size={14} /><strong>{customer?.name ?? 'Customer'}</strong></p>
            <p><Icon name="phone" size={14} />{customer?.phone ?? 'Phone not provided'}</p>
            <p><Icon name="home" size={14} />{customer?.address ?? 'Address not provided'}</p>
          </div>
        </section>

        <section className="figma-detail-section">
          <div className="figma-detail-card figma-progress-card">
            <h2>Order Progress</h2>
            <div className="figma-timeline">
              {progressSteps.map((step, index) => {
                const done = order.status !== 'cancelled' && index <= currentStep
                const current = order.status !== 'cancelled' && index === currentStep
                let description = index === 0 ? formatOrderDateTime(order.placedAt) : 'Pending'
                if (order.status === 'cancelled' && index === 1) description = 'Cancelled before preparation'
                if (order.status === 'cancelled' && index === 2) description = 'Final step • Cancelled'
                if (order.status === 'cancelled' && index === 3) description = 'Not applicable'
                if (current && index !== 0) description = 'Current Step'
                if (done && !current && index > 0) description = 'Completed'
                return (
                  <div className={`figma-timeline-row${done ? ' done' : ''}${current ? ' current' : ''}${order.status === 'cancelled' && index === 2 ? ' cancelled' : ''}`} key={step}>
                    <span className="figma-timeline-marker">
                      {done ? <Icon name="check" size={11} /> : order.status === 'cancelled' && index === 2 ? <Icon name="x" size={11} /> : null}
                    </span>
                    <span className="figma-timeline-copy">
                      <strong>{order.status === 'cancelled' && index === 2 ? 'Cancelled' : step}</strong>
                      <small>{description}</small>
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <div className="screen-footer figma-action-footer">
        <button
          type="button"
          className="figma-outline-action"
          onClick={() => isTerminal ? navigate(-1) : setShowStatusPicker(true)}
        >
          {isTerminal ? 'Back' : 'Update Status'}
        </button>
      </div>
      {showStatusPicker && (
        <StatusPickerModal
          current={order.status}
          onPick={handleStatusPick}
          onClose={() => setShowStatusPicker(false)}
        />
      )}
    </div>
  )
}
