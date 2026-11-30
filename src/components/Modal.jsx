import Icon from './Icon.jsx'

/** Dim overlay + white card, matching the Figma success pop-ups. */
export default function Modal({
  title,
  children,
  buttonLabel,
  onClose,
  secondaryLabel,
  onSecondary,
  icon = 'check',
  iconColor = '#13a875',
  iconBackground = '#e1f4f0',
  buttonVariant = 'primary',
}) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card">
        {icon && (
          <div className="modal-icon" style={{ background: iconBackground }}><Icon name={icon} size={32} color={iconColor} strokeWidth={2.5} /></div>
        )}
        <h2 id="modal-title" className="modal-title">{title}</h2>
        <div className="modal-text">{children}</div>
        <button className={`modal-btn ${buttonVariant === 'danger' ? 'danger' : buttonVariant === 'success' ? 'success' : ''}`} onClick={onClose} autoFocus>{buttonLabel}</button>
        {secondaryLabel && <button className="modal-btn-secondary" onClick={onSecondary}>{secondaryLabel}</button>}
      </div>
    </div>
  )
}
