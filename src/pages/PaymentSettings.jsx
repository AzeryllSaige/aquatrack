import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

const paymentDefaults = {
  gcash: { enabled: true, number: '0917 123 4567', name: 'AquaTrack Water Station' },
  maya: { enabled: true, number: '0917 123 4567', name: 'AquaTrack Water Station' },
  bank: { enabled: false, account: '', bank: 'BDO', name: '' },
  cod: { enabled: true },
}

export default function PaymentSettings() {
  const navigate = useNavigate()
  const { paymentSettings, updatePaymentSettings } = useSimulation()
  const [saved, setSaved] = useState(false)

  const toggle = (key) => {
    setPaymentSettings((prev) => ({ ...prev, [key]: { ...prev[key], enabled: !prev[key].enabled } }))
    setSaved(false)
  }

  const update = (key, field) => (e) => {
    setPaymentSettings((prev) => ({ ...prev, [key]: { ...prev[key], [field]: e.target.value } }))
    setSaved(false)
  }

  const handleSave = () => {
    updatePaymentSettings({ cashless: paymentSettings.cashless, mobilePayments: paymentSettings.mobilePayments })
    setSaved(true)
  }

  return (
    <div className="screen">
      <div className="screen-header">
        <StatusBar />
        <header className="subpage-header">
          <div className="subpage-header-left">
            <button className="back-btn" onClick={() => navigate(-1)} aria-label="Go back">
              <Icon name="arrow-left" size={18} />
            </button>
            <div className="subpage-title-group">
              <div className="subpage-title">Payment Settings</div>
              <div className="subpage-sub">Manage payment methods</div>
            </div>
          </div>
        </header>
      </div>

      <main className="screen-content">
        <div className="payment-list">
          <div className={`payment-card ${paymentSettings.gcash.enabled ? 'enabled' : ''}`}>
            <div className="payment-card-top">
              <div className="payment-card-icon gcash">
                <Icon name="smartphone" size={20} />
              </div>
              <div className="payment-card-info">
                <div className="payment-card-name">GCash</div>
                <div className="payment-card-desc">Mobile wallet payment</div>
              </div>
              <button
                className={`toggle-switch ${paymentSettings.gcash.enabled ? 'on' : ''}`}
                onClick={() => toggle('gcash')}
                aria-label="Toggle GCash"
                aria-pressed={paymentSettings.gcash.enabled}
              >
                <span className="toggle-knob" />
              </button>
            </div>
            {paymentSettings.gcash.enabled && (
              <div className="payment-card-fields">
                <div className="field">
                  <label htmlFor="gcash-number">GCash Number</label>
                  <input id="gcash-number" className="reg-input" value={paymentSettings.gcash.number} onChange={update('gcash', 'number')} />
                </div>
                <div className="field">
                  <label htmlFor="gcash-name">Account Name</label>
                  <input id="gcash-name" className="reg-input" value={paymentSettings.gcash.name} onChange={update('gcash', 'name')} />
                </div>
              </div>
            )}
          </div>

          <div className={`payment-card ${paymentSettings.maya.enabled ? 'enabled' : ''}`}>
            <div className="payment-card-top">
              <div className="payment-card-icon maya">
                <Icon name="smartphone" size={20} />
              </div>
              <div className="payment-card-info">
                <div className="payment-card-name">Maya</div>
                <div className="payment-card-desc">Mobile wallet payment</div>
              </div>
              <button
                className={`toggle-switch ${paymentSettings.maya.enabled ? 'on' : ''}`}
                onClick={() => toggle('maya')}
                aria-label="Toggle Maya"
                aria-pressed={paymentSettings.maya.enabled}
              >
                <span className="toggle-knob" />
              </button>
            </div>
            {paymentSettings.maya.enabled && (
              <div className="payment-card-fields">
                <div className="field">
                  <label htmlFor="maya-number">Maya Number</label>
                  <input id="maya-number" className="reg-input" value={paymentSettings.maya.number} onChange={update('maya', 'number')} />
                </div>
                <div className="field">
                  <label htmlFor="maya-name">Account Name</label>
                  <input id="maya-name" className="reg-input" value={paymentSettings.maya.name} onChange={update('maya', 'name')} />
                </div>
              </div>
            )}
          </div>

          <div className={`payment-card ${paymentSettings.bank.enabled ? 'enabled' : ''}`}>
            <div className="payment-card-top">
              <div className="payment-card-icon bank">
                <Icon name="landmark" size={20} />
              </div>
              <div className="payment-card-info">
                <div className="payment-card-name">Bank Transfer</div>
                <div className="payment-card-desc">Direct bank deposit</div>
              </div>
              <button
                className={`toggle-switch ${paymentSettings.bank.enabled ? 'on' : ''}`}
                onClick={() => toggle('bank')}
                aria-label="Toggle Bank Transfer"
                aria-pressed={paymentSettings.bank.enabled}
              >
                <span className="toggle-knob" />
              </button>
            </div>
            {paymentSettings.bank.enabled && (
              <div className="payment-card-fields">
                <div className="field">
                  <label htmlFor="bank-name">Bank</label>
                  <input id="bank-name" className="reg-input" value={paymentSettings.bank.bank} onChange={update('bank', 'bank')} />
                </div>
                <div className="field">
                  <label htmlFor="bank-account">Account Number</label>
                  <input id="bank-account" className="reg-input" value={paymentSettings.bank.account} onChange={update('bank', 'account')} />
                </div>
                <div className="field">
                  <label htmlFor="bank-holder">Account Name</label>
                  <input id="bank-holder" className="reg-input" value={paymentSettings.bank.name} onChange={update('bank', 'name')} />
                </div>
              </div>
            )}
          </div>

          <div className={`payment-card ${paymentSettings.cod.enabled ? 'enabled' : ''}`}>
            <div className="payment-card-top">
              <div className="payment-card-icon cod">
                <Icon name="cash" size={20} />
              </div>
              <div className="payment-card-info">
                <div className="payment-card-name">Cash on Delivery</div>
                <div className="payment-card-desc">Pay upon delivery</div>
              </div>
              <button
                className={`toggle-switch ${paymentSettings.cod.enabled ? 'on' : ''}`}
                onClick={() => toggle('cod')}
                aria-label="Toggle COD"
                aria-pressed={paymentSettings.cod.enabled}
              >
                <span className="toggle-knob" />
              </button>
            </div>
          </div>

          <button className="reg-btn" onClick={handleSave}>Save Changes</button>
          {saved && <div className="form-ok">Payment settings updated successfully.</div>}
        </div>
      </main>
    </div>
  )
}