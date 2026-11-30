import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'
import { isEmail } from '../utils/validators.js'

export default function EditStoreProfile() {
  const navigate = useNavigate()
  const { storeProfile, updateStoreProfile } = useSimulation()
  const [draft, setDraft] = useState(() => ({ ...storeProfile }))
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const update = (field) => (event) => {
    setDraft((current) => ({ ...current, [field]: event.target.value }))
    setError('')
  }

  const selectLogo = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Choose an image file for your store logo.')
      event.target.value = ''
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('The logo must be 2 MB or smaller.')
      event.target.value = ''
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setError('The selected logo could not be read.')
        return
      }
      setDraft((current) => ({ ...current, logoDataUrl: reader.result, logoName: file.name }))
      setError('')
    }
    reader.onerror = () => setError('The selected logo could not be read. Please choose another file.')
    reader.readAsDataURL(file)
  }

  const save = (event) => {
    event.preventDefault()
    if (!draft.name.trim() || !draft.email.trim() || !draft.phone.trim() || !draft.address.trim()) {
      setError('Complete all store information before saving.')
      return
    }
    if (!isEmail(draft.email)) {
      setError('Enter a valid store email address.')
      return
    }
    if (!/^\+?[\d\s()-]{7,20}$/.test(draft.phone.trim())) {
      setError('Enter a valid store phone number.')
      return
    }
    updateStoreProfile({
      name: draft.name.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      address: draft.address.trim(),
      logoName: draft.logoName,
      logoDataUrl: draft.logoDataUrl,
    })
    setSaved(true)
  }

  return (
    <SettingsPageLayout title="Edit Store Profile" subtitle="" showBottomNav={false} contentClassName="store-edit-page">
      <form className="settings-form-card" onSubmit={save} noValidate>
        <div className="store-logo-editor">
          <div className="store-logo-preview">
            {draft.logoDataUrl ? <img src={draft.logoDataUrl} alt="Store logo preview" /> : <strong>KM</strong>}
          </div>
          <div className="store-logo-copy">
            <strong>Store logo</strong>
            <small>{draft.logoName || 'Upload an image (max 2 MB)'}</small>
            <div className="store-logo-actions">
              <label>Change logo<input type="file" accept="image/*" onChange={selectLogo} /></label>
              <button type="button" onClick={() => setDraft((current) => ({ ...current, logoDataUrl: '', logoName: '' }))}>Remove</button>
            </div>
          </div>
        </div>
        <label className="settings-form-field">
          <span>Store Name</span>
          <input value={draft.name} onChange={update('name')} placeholder="Enter store name" />
        </label>
        <label className="settings-form-field">
          <span>Store Address</span>
          <input value={draft.address} onChange={update('address')} placeholder="Enter full store address" />
        </label>
        <label className="settings-form-field">
          <span>Contact Number</span>
          <input type="tel" value={draft.phone} onChange={update('phone')} placeholder="+63 9XX XXX XXXX" />
        </label>
        <label className="settings-form-field">
          <span>Email Address</span>
          <input type="email" value={draft.email} onChange={update('email')} placeholder="store@example.com" />
        </label>
        {error && <p className="settings-form-error" role="alert">{error}</p>}
        <div className="settings-form-actions">
          <button type="submit" className="settings-primary-button"><Icon name="check" size={14} /> Save changes</button>
          <button type="button" className="settings-secondary-button" onClick={() => navigate('/admin/store-settings')}>Cancel</button>
        </div>
      </form>
      {saved && (
        <Modal title="Saved Changes" buttonLabel="Done" onClose={() => navigate('/admin/store-settings')}>
          Your store profile has been updated successfully.
        </Modal>
      )}
    </SettingsPageLayout>
  )
}
