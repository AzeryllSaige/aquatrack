import Icon from './Icon.jsx'

const statuses = [
  { label: 'Preparing', color: '#0b6e99', icon: 'clock' },
  { label: 'Out for Delivery', color: '#059669', icon: 'bike' },
  { label: 'Delivered', color: '#4f46e5', icon: 'check' },
]

export default function StatusPickerModal({ current, onPick, onClose }) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card" style={{ padding: '28px 22px' }}>
        <div className="modal-icon" style={{ background: '#e6f3f9' }}>
          <Icon name="info" size={32} color="#0b6e99" strokeWidth={2.5} />
        </div>
        <h2 id="modal-title" className="modal-title">Update Status</h2>
        <p className="modal-text" style={{ maxWidth: '100%', marginBottom: 16 }}>
          Choose the new status for this order.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
          {statuses.map((s) => (
            <button
              key={s.label}
              type="button"
              className="od-status-pick-btn"
              onClick={() => onPick(s.label)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '14px 16px', borderRadius: 12,
                border: '1.5px solid ' + (current === s.label ? s.color : 'var(--border-soft)'),
                background: current === s.label ? s.color + '12' : '#fff',
                cursor: 'pointer', textAlign: 'left',
                fontSize: 14, fontWeight: 600, color: 'var(--text)',
              }}
            >
              <span
                style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: s.color + '15', color: s.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}
              >
                <Icon name={s.icon} size={16} color={s.color} />
              </span>
              <span style={{ flex: 1 }}>{s.label}</span>
              {current === s.label && (
                <Icon name="check" size={18} color={s.color} strokeWidth={3} />
              )}
            </button>
          ))}
        </div>
        <button className="modal-btn-secondary" onClick={onClose} style={{ marginTop: 12 }}>
          Cancel
        </button>
      </div>
    </div>
  )
}