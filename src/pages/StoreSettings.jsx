import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

const formatTime = (time) => {
  const [hours, minutes] = time.split(':').map(Number)
  const hour = hours % 12 || 12
  return `${hour}:${String(minutes).padStart(2, '0')} ${hours >= 12 ? 'PM' : 'AM'}`
}

export default function StoreSettings() {
  const navigate = useNavigate()
  const { storeProfile, operatingHours, paymentSettings } = useSimulation()
  const today = operatingHours[(new Date().getDay() + 6) % 7]
  const activePaymentMethods = paymentSettings.methods.filter((method) => method.enabled && method.id !== 'cash-on-delivery')
  const todayHours = today.enabled ? `${formatTime(today.opensAt)} - ${formatTime(today.closesAt)}` : 'Closed'

  return (
    <SettingsPageLayout title="Store Settings" subtitle="">
      <section className="store-settings-profile">
        <div className="store-profile-logo">
          {storeProfile.logoDataUrl ? <img src={storeProfile.logoDataUrl} alt={`${storeProfile.name} logo`} /> : <strong>KM</strong>}
        </div>
        <div className="store-profile-copy">
          <strong>{storeProfile.name}</strong>
          <span className="store-open-badge"><i /> Open now</span>
        </div>
        <button onClick={() => navigate('/admin/edit-store-profile')}>Edit</button>
      </section>

      <section className="store-settings-section">
        <h2>STORE DETAILS</h2>
        <div className="store-settings-details">
          <div className="store-settings-detail-row"><span><Icon name="map-pin" size={14} /></span><small>Address<strong>{storeProfile.address}</strong></small></div>
          <div className="store-settings-detail-row"><span><Icon name="phone" size={14} /></span><small>Contact number<strong>{storeProfile.phone}</strong></small></div>
          <div className="store-settings-detail-row"><span><Icon name="mail" size={14} /></span><small>Email<strong>{storeProfile.email}</strong></small></div>
          <div className="store-settings-detail-row"><span><Icon name="image" size={14} /></span><small>Logo<strong>{storeProfile.logoName || 'No logo uploaded'}</strong></small></div>
        </div>
      </section>

      <section className="store-settings-section">
        <h2>OPERATIONS</h2>
        <button className="store-settings-operation" onClick={() => navigate('/admin/operating-hours')}>
          <span className="store-operation-icon"><Icon name="clock" size={15} /></span>
          <span className="store-operation-copy"><strong>Operating hours</strong><small>Set your store&apos;s business hours</small><em>{todayHours}</em></span>
          <Icon name="chevron-right" size={14} />
        </button>
        <button className="store-settings-operation" onClick={() => navigate('/admin/payment-settings')}>
          <span className="store-operation-icon"><Icon name="credit-card" size={15} /></span>
          <span className="store-operation-copy">
            <strong>Payment methods</strong>
            <small>Manage accepted payments</small>
            <span className="store-payment-tags">
              {(activePaymentMethods.length ? activePaymentMethods.slice(0, 3) : paymentSettings.methods.slice(0, 3)).map((method) => <em key={method.id}>{method.label}</em>)}
            </span>
          </span>
          <Icon name="chevron-right" size={14} />
        </button>
      </section>
    </SettingsPageLayout>
  )
}
