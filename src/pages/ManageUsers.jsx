import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

const roles = [
  { id: 'customer', label: 'Customers', path: '/admin/manage-users' },
  { id: 'admin', label: 'Admin', path: '/admin/manage-admins' },
  { id: 'rider', label: 'Rider', path: '/admin/manage-riders' },
]

const isDisabled = (status) => status === 'disabled' || status === 'inactive'

export default function ManageUsers() {
  const navigate = useNavigate()
  const { customers, admins, riders, updateAccount } = useSimulation()
  const [role, setRole] = useState('customer')
  const [search, setSearch] = useState('')
  const [menuId, setMenuId] = useState(null)
  const [modal, setModal] = useState(null)

  const accounts = useMemo(() => ({
    customer: customers,
    admin: admins,
    rider: riders,
  }[role].filter((account) => !isDisabled(account.status))), [role, customers, admins, riders])

  const filteredAccounts = accounts.filter((account) => {
    const query = search.trim().toLowerCase()
    return !query || [account.id, account.name, account.email, account.phone, account.role]
      .some((value) => String(value || '').toLowerCase().includes(query))
  })

  const showStatusDialog = (account) => {
    setMenuId(null)
    setModal({ type: 'status', account })
  }

  const applyStatus = () => {
    const { account } = modal
    updateAccount(role, account.id, { status: isDisabled(account.status) ? 'active' : 'disabled' })
    setModal({ type: 'success', account, disabled: !isDisabled(account.status) })
  }

  return (
    <SettingsPageLayout
      title="Manage Users"
      subtitle=""
      contentClassName="manage-users-content"
      backTo="/admin/settings"
    >
      <label className="settings-search">
        <Icon name="search" size={16} />
        <input
          aria-label="Search users"
          placeholder="Search by name or email..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>

      <div className="settings-role-tabs" role="tablist" aria-label="User role">
        {roles.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={role === item.id}
            className={role === item.id ? 'active' : ''}
            onClick={() => {
              if (item.id !== 'customer') {
                navigate(item.path)
                return
              }
              setRole('customer')
              setSearch('')
              setMenuId(null)
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="settings-account-list">
        {filteredAccounts.length ? filteredAccounts.map((account) => {
          const disabled = isDisabled(account.status)
          return (
            <article className="settings-account-card" key={account.id}>
              <button
                className="settings-account-main"
                onClick={() => navigate(`/admin/user-details/${role}/${account.id}`)}
              >
                <span className={`settings-account-avatar ${role}`}>
                  <Icon name="user" size={17} />
                </span>
                <span className="settings-account-copy">
                  <span className="settings-account-name">{account.name}</span>
                  <span className="settings-account-role-tag">{account.role || (role === 'customer' ? 'Customer' : role === 'admin' ? 'Administrator' : 'Rider')}</span>
                  <span className="settings-account-contact">{account.email}</span>
                </span>
              </button>
              <div className="settings-account-menu-wrap">
                <button
                  className="settings-account-overflow"
                  aria-label={`Actions for ${account.name}`}
                  aria-expanded={menuId === account.id}
                  onClick={() => setMenuId(menuId === account.id ? null : account.id)}
                >
                  <Icon name="more-horizontal" size={15} />
                </button>
                {menuId === account.id && (
                  <div className="settings-account-menu">
                    <button onClick={() => navigate(`/admin/user-details/${role}/${account.id}`)}>
                      <Icon name="user" size={12} /> User details
                    </button>
                    <button onClick={() => showStatusDialog(account)}>
                      <Icon name={disabled ? 'user-check' : 'user-x'} size={12} />
                      {disabled ? 'Enable account' : 'Disable account'}
                    </button>
                  </div>
                )}
              </div>
            </article>
          )
        }) : <p className="settings-empty-state">No accounts found.</p>}
      </div>

      {modal?.type === 'status' && (
        <Modal
          title={isDisabled(modal.account.status) ? 'Enable this account?' : 'Disable this account?'}
          icon={isDisabled(modal.account.status) ? 'user-check' : 'user-x'}
          buttonLabel={isDisabled(modal.account.status) ? 'Yes, Enable Account' : 'Yes, Disable Account'}
          buttonVariant={isDisabled(modal.account.status) ? 'success' : 'danger'}
          onClose={applyStatus}
          secondaryLabel="Cancel"
          onSecondary={() => setModal(null)}
        >
          {isDisabled(modal.account.status)
            ? `Enable ${modal.account.name}'s account? They will regain access.`
            : `Disable ${modal.account.name}'s account? They will no longer be able to sign in.`}
        </Modal>
      )}
      {modal?.type === 'success' && (
        <Modal
          title={modal.disabled ? 'Account Disabled' : 'Account Enabled'}
          buttonLabel="Done"
          onClose={() => setModal(null)}
        >
          {modal.account.name}'s account has been {modal.disabled ? 'disabled' : 'enabled'}.
        </Modal>
      )}
    </SettingsPageLayout>
  )
}
