import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

const disabled = (status) => status === 'disabled' || status === 'inactive'

export default function AccountDetails() {
  const navigate = useNavigate()
  const { role, id } = useParams()
  const { customers, admins, riders, updateAccount } = useSimulation()
  const [dialog, setDialog] = useState(null)
  const accounts = { customer: customers, admin: admins, rider: riders }
  const account = accounts[role]?.find((item) => item.id === id)

  if (!account) {
    return (
      <SettingsPageLayout title="User Details" subtitle="">
        <p className="settings-empty-state">This account is no longer available.</p>
      </SettingsPageLayout>
    )
  }

  const roleName = role === 'admin' ? account.role || 'Administrator' : role === 'rider' ? 'Rider' : 'Customer'
  const formatDate = (value) => {
    if (!value) return '—'
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString('en-PH', { day: 'numeric', month: 'short', year: 'numeric' })
  }
  const confirmStatus = () => {
    const nextDisabled = !disabled(account.status)
    updateAccount(role, id, { status: nextDisabled ? 'disabled' : 'active' })
    setDialog({ type: 'success', nextDisabled })
  }

  return (
    <SettingsPageLayout
      title="User Details"
      subtitle=""
      action={
        <button className="settings-edit-icon-button" onClick={() => navigate(`/admin/edit-account/${role}/${id}`)} aria-label="Edit account">
          <Icon name="edit" size={14} />
        </button>
      }
    >
      <section className="account-details-card">
        <div className={`account-detail-avatar ${role}`}>
          {account.photoDataUrl ? <img src={account.photoDataUrl} alt="" /> : <Icon name="user" size={22} />}
        </div>
        <h2>{account.name}</h2>
        <span className={`settings-status-badge ${disabled(account.status) ? 'disabled' : 'active'}`}>
          {disabled(account.status) ? 'Disabled' : 'Active'}
        </span>
      </section>

      <section className="settings-detail-group account-info-group">
        <h3>Information</h3>
        <div className="settings-detail-row"><small>Email</small><strong>{account.email || '—'}</strong></div>
        <div className="settings-detail-row"><small>Phone</small><strong>{account.phone || '—'}</strong></div>
        <div className="settings-detail-row"><small>Role</small><strong>{roleName}</strong></div>
        <div className="settings-detail-row"><small>Date joined</small><strong>{formatDate(account.createdAt)}</strong></div>
        {role === 'rider' && <>
          <div className="settings-detail-row"><small>License Number</small><strong>{account.licenseNumber || '—'}</strong></div>
          <div className="settings-detail-row"><small>License Plate</small><strong>{account.plate || '—'}</strong></div>
        </>}
      </section>

      <section className="account-status-details">
        <h3>Account Status</h3>
        <p>This user can sign in and use the app. Disabling the account blocks sign-in without deleting any of their data.</p>
      </section>
      <div className="account-status-actions">
        <button className="account-disable-button" onClick={() => setDialog({ type: 'confirm' })} disabled={disabled(account.status)}>
          Disable Account
        </button>
        <button className="account-enable-button" onClick={() => setDialog({ type: 'confirm' })} disabled={!disabled(account.status)}>
          Enable Account
        </button>
      </div>

      {dialog?.type === 'confirm' && (
        <Modal
          title={disabled(account.status) ? 'Enable this account?' : 'Disable this account?'}
          icon={disabled(account.status) ? 'check-circle' : 'alert-triangle'}
          iconColor={disabled(account.status) ? '#15955f' : '#dc3c3c'}
          iconBackground={disabled(account.status) ? '#e5f7ef' : '#fdebec'}
          buttonLabel={disabled(account.status) ? 'Yes, Enable Account' : 'Yes, Disable Account'}
          buttonVariant={disabled(account.status) ? 'success' : 'danger'}
          onClose={confirmStatus}
          secondaryLabel="Cancel"
          onSecondary={() => setDialog(null)}
        >
          {disabled(account.status)
            ? `Are you sure you want to enable ${account.name}'s account? They will be able to sign in and use the app again.`
            : `Are you sure you want to disable ${account.name}'s account? They won't be able to sign in until you enable it again. None of their data will be deleted.`}
        </Modal>
      )}
      {dialog?.type === 'success' && (
        <Modal title={dialog.nextDisabled ? 'Account Disabled' : 'Account Enabled'} buttonLabel="Done" onClose={() => setDialog(null)}>
          {dialog.nextDisabled
            ? `${account.name} can no longer sign in to the app.`
            : `${account.name} can now sign in to the app again.`}
        </Modal>
      )}
    </SettingsPageLayout>
  )
}
