import { useState } from 'react'
import Icon from './Icon.jsx'

const statuses = [
  { value: 'preparing', label: 'Preparing', description: 'Order is being prepared by the restaurant.', icon: 'clock' },
  { value: 'out_for_delivery', label: 'Out for Delivery', description: 'Rider is on the way to deliver the order.', icon: 'bike' },
  { value: 'delivered', label: 'Delivered', description: 'Order has been successfully delivered.', icon: 'check' },
]

export default function StatusPickerModal({ current, onPick, onClose }) {
  const [selectedStatus, setSelectedStatus] = useState(current)

  return (
    <div className="figma-sheet-overlay" role="presentation" onClick={onClose}>
      <section
        className="figma-status-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="status-sheet-title"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="figma-sheet-handle" />
        <div className="figma-sheet-heading">
          <span className="figma-sheet-icon"><Icon name="truck" size={20} /></span>
          <div>
            <h2 id="status-sheet-title">Update Order Status</h2>
            <p>Change the status of this order and keep your customer informed.</p>
          </div>
        </div>
        <div className="figma-status-options">
          {statuses.map((status) => {
            const selected = selectedStatus === status.value
            return (
              <button
                type="button"
                key={status.value}
                className={`figma-status-option${selected ? ' selected' : ''}`}
                onClick={() => setSelectedStatus(status.value)}
                aria-pressed={selected}
              >
                <span className="figma-status-option-icon"><Icon name={status.icon} size={17} /></span>
                <span className="figma-status-option-copy">
                  <strong>{status.label}</strong>
                  <small>{status.description}</small>
                </span>
                <span className="figma-radio">{selected && <i />}</span>
              </button>
            )
          })}
        </div>
        <button type="button" className="figma-primary-action" onClick={() => onPick(selectedStatus)}>Update Status</button>
      </section>
    </div>
  )
}
