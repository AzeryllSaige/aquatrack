import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function SecuritySettings() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const { securitySettings, updatePreferenceSettings } = useSimulation()
  const [dialog, setDialog] = useState(null)
  const sessions = securitySettings.activeSessions || []
  const history = securitySettings.loginHistory || []
  const passwordUpdatedAt = securitySettings.passwordChangedAt ? new Date(securitySettings.passwordChangedAt) : null
  const monthsSincePasswordChange = passwordUpdatedAt && !Number.isNaN(passwordUpdatedAt.getTime())
    ? Math.max(0, (new Date().getFullYear() - passwordUpdatedAt.getFullYear()) * 12 + new Date().getMonth() - passwordUpdatedAt.getMonth())
    : null
  const passwordChangeLabel = monthsSincePasswordChange === null
    ? 'Not changed yet'
    : monthsSincePasswordChange === 0
      ? 'Changed this month'
      : `Last changed ${monthsSincePasswordChange} months ago`

  const toggle = (id) => {
    updatePreferenceSettings('securitySettings', { ...securitySettings, [id]: !securitySettings[id] })
  }

  const enableAuthenticator = () => {
    updatePreferenceSettings('securitySettings', { ...securitySettings, authenticatorApp: true })
    setDialog({ type: 'authenticator-done' })
  }

  const signOutOtherSessions = () => {
    updatePreferenceSettings('securitySettings', {
      ...securitySettings,
      activeSessions: sessions.filter((session) => session.current),
    })
    setDialog({ type: 'sessions-ended' })
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <SettingsPageLayout title="Security" subtitle="" showBottomNav={false}>
      <div className="settings-secure-banner">
        <Icon name="shield-check" size={14} />
        <span><strong>Your Account is secure</strong><small>Last checked today</small></span>
      </div>

      <section className="settings-security-section">
        <h2>LOGIN</h2>
        <button className="settings-security-row" onClick={() => navigate('/admin/change-password')}>
          <span className="settings-security-icon"><Icon name="key" size={14} /></span>
          <span><strong>Change Password</strong><small>{passwordChangeLabel}</small></span>
          <Icon name="chevron-right" size={13} />
        </button>
        <div className="settings-security-row">
          <span className="settings-security-icon"><Icon name="fingerprint" size={14} /></span>
          <span><strong>Biometric Login</strong><small>Use your device&apos;s fingerprint or face ID</small></span>
          <button type="button" role="switch" aria-checked={securitySettings.biometricLogin} aria-label="Biometric Login" className={`settings-switch ${securitySettings.biometricLogin ? 'on' : ''}`} onClick={() => toggle('biometricLogin')}><span /></button>
        </div>
      </section>

      <section className="settings-security-section">
        <h2>TWO-STEP AUTHENTICATION</h2>
        <div className="settings-security-row">
          <span className="settings-security-icon"><Icon name="smartphone" size={14} /></span>
          <span><strong>SMS Authentication</strong><small>+63 9XX XXX XXXX</small></span>
          <button type="button" role="switch" aria-checked={securitySettings.smsAuthentication} aria-label="SMS Authentication" className={`settings-switch ${securitySettings.smsAuthentication ? 'on' : ''}`} onClick={() => toggle('smsAuthentication')}><span /></button>
        </div>
        <div className="settings-security-row">
          <span className="settings-security-icon"><Icon name="lock" size={14} /></span>
          <span><strong>Authenticator App</strong><small>{securitySettings.authenticatorApp ? 'Set up' : 'Not set up'}</small></span>
          {securitySettings.authenticatorApp
            ? <button type="button" role="switch" aria-checked="true" aria-label="Authenticator App" className="settings-switch on" onClick={(event) => { event.stopPropagation(); toggle('authenticatorApp') }}><span /></button>
            : <button className="settings-security-chevron" onClick={() => setDialog({ type: 'authenticator' })} aria-label="Set up authenticator app"><Icon name="chevron-right" size={13} /></button>}
        </div>
      </section>

      <section className="settings-security-section">
        <h2>ACTIVITY</h2>
        <button className="settings-security-row" onClick={() => setDialog({ type: 'sessions' })}>
          <span className="settings-security-icon"><Icon name="smartphone" size={14} /></span>
          <span><strong>Active Sessions</strong><small>{sessions.length} devices logged in</small></span>
          <Icon name="chevron-right" size={13} />
        </button>
        <button className="settings-security-row" onClick={() => setDialog({ type: 'history' })}>
          <span className="settings-security-icon"><Icon name="clock" size={14} /></span>
          <span><strong>Login History</strong><small>View activity from the last 30 days</small></span>
          <Icon name="chevron-right" size={13} />
        </button>
      </section>

      <button className="settings-security-logout" onClick={handleLogout}><Icon name="logout" size={13} /> Log out</button>

      {dialog?.type === 'authenticator' && (
        <Modal title="Authenticator App" buttonLabel={securitySettings.authenticatorApp ? 'Done' : 'Set Up'} onClose={securitySettings.authenticatorApp ? () => setDialog(null) : enableAuthenticator} secondaryLabel="Cancel" onSecondary={() => setDialog(null)}>
          {securitySettings.authenticatorApp ? 'Authenticator app verification is enabled.' : 'Set up an authenticator app as an additional sign-in verification method.'}
        </Modal>
      )}
      {dialog?.type === 'authenticator-done' && (
        <Modal title="Authenticator Enabled" buttonLabel="Done" onClose={() => setDialog(null)}>Authenticator app verification is now enabled.</Modal>
      )}
      {dialog?.type === 'sessions' && (
        <Modal title="Active Sessions" buttonLabel="Done" onClose={() => setDialog(null)} secondaryLabel="Sign out other devices" onSecondary={signOutOtherSessions}>
          <div className="settings-modal-list">
            {sessions.map((session) => (
              <p key={session.id}><strong>{session.device}{session.current ? ' (This device)' : ''}</strong><span>{session.location}</span></p>
            ))}
          </div>
        </Modal>
      )}
      {dialog?.type === 'sessions-ended' && (
        <Modal title="Sessions Updated" buttonLabel="Done" onClose={() => setDialog(null)}>You have been signed out of other devices.</Modal>
      )}
      {dialog?.type === 'history' && (
        <Modal title="Login History" buttonLabel="Done" onClose={() => setDialog(null)}>
          <div className="settings-modal-list">
            {history.map((entry) => (
              <p key={entry.id}><strong>{entry.device}</strong><span>{entry.location} · {new Date(entry.signedInAt).toLocaleString('en-PH')}</span><span>{entry.result}</span></p>
            ))}
          </div>
        </Modal>
      )}
    </SettingsPageLayout>
  )
}
