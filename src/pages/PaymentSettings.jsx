import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function PaymentSettings() {
  const { paymentSettings, updatePaymentSettings } = useSimulation()
  const [draft, setDraft] = useState(() => ({
    ...paymentSettings,
    methods: paymentSettings.methods.map((method) => ({ ...method })),
  }))
  const [saved, setSaved] = useState(false)

  const toggleMethod = (id) => {
    setDraft((current) => ({
      ...current,
      methods: current.methods.map((method) => method.id === id ? { ...method, enabled: !method.enabled } : method),
    }))
    setSaved(false)
  }

  const save = () => {
    updatePaymentSettings(draft)
    setSaved(true)
  }
  const methods = draft.methods.filter((method) => method.id !== 'cash-on-delivery')
  const cashOnDelivery = draft.methods.find((method) => method.id === 'cash-on-delivery')

  return (
    <SettingsPageLayout title="Payment Settings" subtitle="" showBottomNav={false} contentClassName="settings-payment-page">
      <section className="settings-payment-list" aria-label="Payment methods">
        {methods.map((method) => (
          <div className="settings-payment-row" key={method.id}>
            <span className={`settings-payment-icon ${method.id}`}>
              {method.id === 'gcash' ? <b>G</b> : method.id === 'maya' ? <b>m</b> : method.id === 'paypal' ? <b>P</b> : <Icon name={method.icon} size={15} />}
            </span>
            <span className="settings-payment-copy">
              <strong>{method.label}</strong>
              <small>{method.description}</small>
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={method.enabled}
              aria-label={`${method.enabled ? 'Disable' : 'Enable'} ${method.label}`}
              className={`settings-switch ${method.enabled ? 'on' : ''}`}
              onClick={() => toggleMethod(method.id)}
            ><span /></button>
          </div>
        ))}
      </section>

      <section className="settings-payment-confirmation">
        <div className="settings-section-heading">
          <h2>Payment Confirmation</h2>
          <p>Choose how incoming payments are confirmed.</p>
        </div>
        {[
          { id: 'automatic', title: 'Automatically confirm payments', description: 'Payments are confirmed automatically.' },
          { id: 'manual', title: 'Require manual confirmation', description: 'Review and confirm each payment manually.' },
        ].map((option) => (
          <label className={`settings-radio-option ${draft.confirmation === option.id ? 'selected' : ''}`} key={option.id}>
            <input
              type="radio"
              name="payment-confirmation"
              value={option.id}
              checked={draft.confirmation === option.id}
              onChange={() => { setDraft((current) => ({ ...current, confirmation: option.id })); setSaved(false) }}
            />
            <span><strong>{option.title}</strong><small>{option.description}</small></span>
          </label>
        ))}
      </section>

      {cashOnDelivery && (
        <div className="settings-payment-row settings-cod-row">
          <span className="settings-payment-icon cash-on-delivery"><Icon name="cash" size={15} /></span>
          <span className="settings-payment-copy"><strong>Cash on Delivery</strong></span>
          <button type="button" role="switch" aria-checked={cashOnDelivery.enabled} aria-label={`${cashOnDelivery.enabled ? 'Disable' : 'Enable'} Cash on Delivery`} className={`settings-switch ${cashOnDelivery.enabled ? 'on' : ''}`} onClick={() => toggleMethod(cashOnDelivery.id)}><span /></button>
        </div>
      )}

      <button className="settings-primary-button settings-full-button" onClick={save}>
        <Icon name="check" size={15} /> Save Changes
      </button>
      {saved && <Modal title="Saved Changes" buttonLabel="Done" onClose={() => setSaved(false)}>Your payment settings have been updated successfully.</Modal>}
    </SettingsPageLayout>
  )
}
