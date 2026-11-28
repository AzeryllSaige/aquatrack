import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function EditStoreProfile() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { storeProfile, updateStoreProfile } = useSimulation()
  const [saved, setSaved] = useState(false)

  const update = (key) => (e) => {
    updateStoreProfile({ [key]: e.target.value })
    setSaved(false)
  }

  const handleSave = () => {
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
              <div className="subpage-title">Edit Store Profile</div>
              <div className="subpage-sub">Update your store information</div>
            </div>
          </div>
        </header>
      </div>

      <main className="screen-content">
        <div className="form-card">
          <div className="field">
            <label htmlFor="store-name">Store Name</label>
            <input id="store-name" className="reg-input" value={storeProfile.name} onChange={update('name')} />
          </div>
          <div className="field">
            <label htmlFor="store-tagline">Tagline</label>
            <input id="store-tagline" className="reg-input" value={storeProfile.tagline} onChange={update('tagline')} />
          </div>
          <div className="field">
            <label htmlFor="store-email">Email</label>
            <input id="store-email" type="email" className="reg-input" value={storeProfile.email} onChange={update('email')} />
          </div>
          <div className="field">
            <label htmlFor="store-phone">Phone</label>
            <input id="store-phone" className="reg-input" value={storeProfile.phone} onChange={update('phone')} />
          </div>
          <div className="field">
            <label htmlFor="store-address">Address</label>
            <textarea id="store-address" className="reg-input form-textarea" value={storeProfile.address} onChange={update('address')} />
          </div>
          <div className="field">
            <label htmlFor="store-permit">Permit Number</label>
            <input id="store-permit" className="reg-input" value={storeProfile.permit} onChange={update('permit')} />
          </div>
          <div className="field">
            <label htmlFor="store-website">Website</label>
            <input id="store-website" className="reg-input" value={storeProfile.website} onChange={update('website')} />
          </div>

          <button className="reg-btn" onClick={handleSave}>Save Changes</button>
          {saved && <div className="form-ok">Store profile updated successfully.</div>}
        </div>
      </main>
    </div>
  )
}