import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function ManageRoleAccounts({ role }) {
  const navigate = useNavigate()
  const { admins, riders, updateAccount } = useSimulation()
  const accounts = (role === 'rider' ? riders : admins).filter((account) => account.status !== 'disabled' && account.status !== 'inactive')
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [menuId, setMenuId] = useState(null)
  const isRider = role === 'rider'
  const label = isRider ? 'Rider' : 'Admin'
  const filtered = accounts.filter((account) => (
    [account.id, account.name, account.email, account.phone, account.plate]
      .some((value) => String(value || '').toLowerCase().includes(search.trim().toLowerCase()))
  ))
  const disabled = (status) => status === 'disabled' || status === 'inactive'
  const roleTabs = [
    { id: 'customer', label: 'Customers', path: '/admin/manage-users' },
    { id: 'admin', label: 'Admin', path: '/admin/manage-admins' },
    { id: 'rider', label: 'Rider', path: '/admin/manage-riders' },
  ]

  const applyStatus = () => {
    const shouldDisable = !disabled(modal.account.status)
    updateAccount(role, modal.account.id, { status: shouldDisable ? 'disabled' : 'active' })
    setModal({ type: 'success', account: modal.account, shouldDisable })
  }

  return (
    <SettingsPageLayout
      title={`Manage ${isRider ? 'Riders' : 'Admins'}`}
      subtitle=""
      backTo="/admin/settings"
      action={
        <button className="settings-add-button" onClick={() => navigate(isRider ? '/admin/add-rider' : '/admin/add-admin')}>
          <Icon name="plus" size={15} /> Add {label}
        </button>
      }
    >
      <label className="settings-search">
        <Icon name="search" size={14} />
        <input aria-label={`Search ${label.toLowerCase()}s`} placeholder="Search by name or email..." value={search} onChange={(event) => setSearch(event.target.value)} />
      </label>
      <div className="settings-role-tabs" role="tablist" aria-label="Account type">
        {roleTabs.map((tab) => (
          <button key={tab.id} role="tab" aria-selected={role === tab.id} className={role === tab.id ? 'active' : ''} onClick={() => navigate(tab.path)}>{tab.label}</button>
        ))}
      </div>

      <div className="settings-account-list">
        {filtered.length ? filtered.map((account) => (
          <article className="settings-account-card" key={account.id}>
            <button className="settings-account-main" onClick={() => navigate(`/admin/user-details/${role}/${account.id}`)}>
              <span className={`settings-account-avatar ${role}`}><Icon name="user" size={17} /></span>
              <span className="settings-account-copy">
                <span className="settings-account-name">{account.name}</span>
                <span className="settings-account-role-tag">{account.role || (isRider ? 'Rider' : 'Administrator')}</span>
                <span className="settings-account-contact"><Icon name="mail" size={9} /> {account.email}</span>
              </span>
            </button>
            <div className="settings-account-menu-wrap">
              <button className="settings-account-overflow" aria-label={`Actions for ${account.name}`} aria-expanded={menuId === account.id} onClick={() => setMenuId(menuId === account.id ? null : account.id)}>
                <Icon name="more-horizontal" size={15} />
              </button>
              {menuId === account.id && (
                <div className="settings-account-menu">
                  <button onClick={() => navigate(`/admin/user-details/${role}/${account.id}`)}><Icon name="user" size={12} /> User details</button>
                  <button onClick={() => navigate(`/admin/edit-account/${role}/${account.id}`)}><Icon name="edit" size={12} /> Edit account</button>
                  <button onClick={() => { setMenuId(null); setModal({ type: 'confirm', account }) }}><Icon name="user-x" size={12} /> Disable account</button>
                </div>
              )}
            </div>
          </article>
        )) : <p className="settings-empty-state">No {label.toLowerCase()} accounts found.</p>}
      </div>

      {modal?.type === 'confirm' && (
        <Modal
          title={disabled(modal.account.status) ? 'Enable this account?' : 'Disable this account?'}
          icon={disabled(modal.account.status) ? 'user-check' : 'user-x'}
          buttonLabel={disabled(modal.account.status) ? 'Yes, Enable Account' : 'Yes, Disable Account'}
          buttonVariant={disabled(modal.account.status) ? 'success' : 'danger'}
          onClose={applyStatus}
          secondaryLabel="Cancel"
          onSecondary={() => setModal(null)}
        >
          {disabled(modal.account.status)
            ? `Enable ${modal.account.name}'s account?`
            : `Disable ${modal.account.name}'s account? They will no longer be able to sign in.`}
        </Modal>
      )}
      {modal?.type === 'success' && (
        <Modal title={modal.shouldDisable ? 'Account Disabled' : 'Account Enabled'} buttonLabel="Done" onClose={() => setModal(null)}>
          {modal.account.name}'s account has been {modal.shouldDisable ? 'disabled' : 'enabled'}.
        </Modal>
      )}
    </SettingsPageLayout>
  )
}
