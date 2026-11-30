import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function DisabledAccounts() {
  const navigate = useNavigate()
  const { customers, admins, riders, updateAccount } = useSimulation()
  const [selected, setSelected] = useState(null)
  const disabledAccounts = useMemo(() => [
    ...customers.map((account) => ({ ...account, accountRole: 'customer', roleLabel: 'Customer' })),
    ...admins.map((account) => ({ ...account, accountRole: 'admin', roleLabel: 'Administrator' })),
    ...riders.map((account) => ({ ...account, accountRole: 'rider', roleLabel: 'Rider' })),
  ].filter((account) => account.status === 'disabled' || account.status === 'inactive'), [customers, admins, riders])
  const enable = () => {
    updateAccount(selected.accountRole, selected.id, { status: 'active' })
    setSelected({ ...selected, confirmed: true })
  }

  return (
    <SettingsPageLayout title="Disabled Accounts" subtitle="">
      <section className="account-disabled-notice">
        <span><Icon name="ban" size={18} /></span>
        <strong>Account Disabled</strong>
        <p>Disabled accounts can no longer sign in to the app. Their orders and account data are safe, and you can enable the account again anytime.</p>
      </section>
      <div className="settings-account-list">
        {disabledAccounts.length ? disabledAccounts.map((account) => (
          <article className="settings-account-card" key={`${account.accountRole}-${account.id}`}>
            <button className="settings-account-main" onClick={() => navigate(`/admin/user-details/${account.accountRole}/${account.id}`)}>
              <span className={`settings-account-avatar ${account.accountRole}`}>
                <Icon name={account.accountRole === 'admin' ? 'shield' : account.accountRole === 'rider' ? 'bike' : 'user'} size={17} />
              </span>
              <span className="settings-account-copy">
                <span className="settings-account-name">{account.name}</span>
                <span className="settings-account-id">{account.id}</span>
                <span className="settings-account-contact">{account.email}</span>
              </span>
              <span className="settings-status-badge disabled">Disabled</span>
            </button>
            <div className="settings-account-card-footer">
              <span>{account.roleLabel}</span>
              <button className="settings-row-action-button" onClick={() => setSelected(account)}>
                <Icon name="user-check" size={13} /> Enable
              </button>
            </div>
          </article>
        )) : <p className="settings-empty-state">No disabled accounts found.</p>}
      </div>

      {selected && !selected.confirmed && (
        <Modal title="Enable this account?" icon="check-circle" buttonLabel="Yes, Enable Account" buttonVariant="success" onClose={enable} secondaryLabel="Cancel" onSecondary={() => setSelected(null)}>
          Enable {selected.name}'s account? They will regain access.
        </Modal>
      )}
      {selected?.confirmed && (
        <Modal title="Account Enabled" buttonLabel="Done" onClose={() => setSelected(null)}>
          {selected.name}'s account has been enabled.
        </Modal>
      )}
    </SettingsPageLayout>
  )
}
