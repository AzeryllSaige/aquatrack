import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'
import { isStrongPassword } from '../utils/validators.js'

export default function ChangePassword() {
  const navigate = useNavigate()
  const { changePassword } = useAuth()
  const { securitySettings, updatePreferenceSettings } = useSimulation()
  const [values, setValues] = useState({ current: '', next: '', confirmation: '' })
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [showCharacters, setShowCharacters] = useState(false)

  const update = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
    setError('')
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!values.current || !values.next || !values.confirmation) {
      setError('Complete all password fields.')
      return
    }
    if (!isStrongPassword(values.next)) {
      setError('Use at least 8 characters, including a letter and a number.')
      return
    }
    if (values.next !== values.confirmation) {
      setError('New password and confirmation do not match.')
      return
    }
    setSubmitting(true)
    try {
      await changePassword(values.current, values.next)
      updatePreferenceSettings('securitySettings', { ...securitySettings, passwordChangedAt: new Date().toISOString() })
      setValues({ current: '', next: '', confirmation: '' })
      setSaved(true)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Password could not be updated.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <SettingsPageLayout title="Change Password" subtitle="" showBottomNav={false} contentClassName="change-password-page">
      <form className="settings-form-card" onSubmit={submit} noValidate>
        <label className="settings-form-field">
          <span>Current Password</span>
          <input type={showCharacters ? 'text' : 'password'} autoComplete="current-password" value={values.current} onChange={update('current')} placeholder="Enter current password" />
        </label>
        <label className="settings-form-field">
          <span>New Password</span>
          <input type={showCharacters ? 'text' : 'password'} autoComplete="new-password" value={values.next} onChange={update('next')} placeholder="Enter new password" />
        </label>
        <p className="settings-help-text">At least 8 characters, including a letter and a number.</p>
        <label className="settings-form-field">
          <span>Confirm New Password</span>
          <input type={showCharacters ? 'text' : 'password'} autoComplete="new-password" value={values.confirmation} onChange={update('confirmation')} placeholder="Re-enter new password" />
        </label>
        <label className="settings-show-characters"><input type="checkbox" checked={showCharacters} onChange={(event) => setShowCharacters(event.target.checked)} /> Show characters</label>
        {error && <p className="settings-form-error" role="alert">{error}</p>}
        <div className="settings-form-actions">
          <button type="submit" className="settings-primary-button" disabled={submitting}>{submitting ? 'Updating...' : 'Save changes'}</button>
          <button type="button" className="settings-secondary-button" onClick={() => navigate('/admin/security')}>Cancel</button>
        </div>
      </form>
      {saved && <Modal title="Password Updated" buttonLabel="Back" onClose={() => navigate('/admin/security')}>Your password has been updated successfully.</Modal>}
    </SettingsPageLayout>
  )
}
