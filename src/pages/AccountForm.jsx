import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'
import { isEmail } from '../utils/validators.js'

const emptyDraft = {
  name: '',
  email: '',
  phone: '',
  vehicle: '',
  plate: '',
  licenseNumber: '',
  role: 'Administrator',
  status: 'active',
  photoDataUrl: '',
}

export default function AccountForm({ initialRole = 'admin' }) {
  const navigate = useNavigate()
  const { role: routeRole, id } = useParams()
  const role = routeRole || initialRole
  const { customers, admins, riders, addAccount, updateAccount } = useSimulation()
  const accountLists = useMemo(() => ({ customer: customers, admin: admins, rider: riders }), [customers, admins, riders])
  const existing = id ? accountLists[role]?.find((account) => account.id === id) : null
  const isEditing = Boolean(id)
  const isRider = role === 'rider'
  const roleTitle = role === 'admin' ? 'Admin' : isRider ? 'Rider' : 'Customer'
  const [draft, setDraft] = useState(() => existing ? { ...emptyDraft, ...existing } : { ...emptyDraft, role: isRider ? 'Rider' : 'Administrator' })
  const [error, setError] = useState('')
  const [savedName, setSavedName] = useState('')

  useEffect(() => {
    setDraft(existing ? { ...emptyDraft, ...existing } : { ...emptyDraft, role: isRider ? 'Rider' : 'Administrator' })
  }, [existing, isRider])

  const update = (field) => (event) => {
    setDraft((current) => ({ ...current, [field]: event.target.value }))
    setError('')
  }

  const selectPhoto = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) {
      setError('Choose an image file no larger than 2 MB.')
      event.target.value = ''
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setError('The selected photo could not be read.')
        return
      }
      setDraft((current) => ({ ...current, photoDataUrl: reader.result }))
      setError('')
    }
    reader.onerror = () => setError('The selected photo could not be read. Please choose another file.')
    reader.readAsDataURL(file)
  }

  const save = (event) => {
    event.preventDefault()
    const name = draft.name.trim()
    const email = draft.email.trim()
    const phone = draft.phone.trim()
    if (!name || !email || !phone) {
      setError('Name, email, and phone number are required.')
      return
    }
    if (!isEmail(email)) {
      setError('Enter a valid email address.')
      return
    }
    if (!/^\+?[\d\s()-]{7,20}$/.test(phone)) {
      setError('Enter a valid phone number.')
      return
    }
    if (isRider && (!draft.licenseNumber.trim() || !draft.plate.trim())) {
      setError('License number and plate number are required for riders.')
      return
    }
    const duplicate = Object.values(accountLists).flat().some((account) => (
      account.email?.toLowerCase() === email.toLowerCase() && account.id !== id
    ))
    if (duplicate) {
      setError('An account with this email already exists.')
      return
    }

    const values = {
      name,
      email,
      phone,
      role: role === 'admin' ? draft.role : isRider ? 'Rider' : 'Customer',
      status: draft.status,
      photoDataUrl: draft.photoDataUrl,
      ...(isRider ? {
        vehicle: draft.vehicle.trim() || 'Motorcycle',
        plate: draft.plate.trim(),
        licenseNumber: draft.licenseNumber.trim(),
      } : {}),
    }
    if (isEditing) {
      updateAccount(role, id, values)
      navigate('/admin/changes-saved', { state: { account: { ...existing, ...values }, role: roleTitle } })
      return
    }
    addAccount(role, values)
    setSavedName(name)
  }

  if (isEditing && !existing) {
    return (
      <SettingsPageLayout title="Edit Account" subtitle="Account not found">
        <p className="settings-empty-state">This account is no longer available.</p>
      </SettingsPageLayout>
    )
  }

  const displayDate = (value) => {
    if (!value) return 'Today, 9:41 AM'
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? 'Today, 9:41 AM' : date.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const finish = () => navigate(isEditing ? `/admin/user-details/${role}/${id}` : role === 'rider' ? '/admin/manage-riders' : role === 'admin' ? '/admin/manage-admins' : '/admin/manage-users')
  const addAnother = () => {
    setSavedName('')
    setDraft({ ...emptyDraft, role: isRider ? 'Rider' : 'Administrator' })
    setError('')
  }

  return (
    <SettingsPageLayout
      title={isEditing ? `Edit ${roleTitle}` : `Add ${roleTitle}`}
      subtitle={isEditing ? 'Update account information' : `Create a new ${role === 'admin' ? 'administrator' : roleTitle.toLowerCase()} account`}
      contentClassName="account-form-content"
      showBottomNav={false}
    >
      <form className="settings-account-form" onSubmit={save} noValidate>
        {isEditing ? (
          <section className="settings-edit-account-summary">
            <div className="settings-edit-account-avatar">{draft.photoDataUrl ? <img src={draft.photoDataUrl} alt="" /> : <Icon name="user" size={17} />}</div>
            <span><strong>{draft.name}</strong><small>{role === 'admin' ? 'Admin profile' : roleTitle} · Joined {displayDate(draft.createdAt)}</small></span>
            <em className={`settings-status-badge ${draft.status === 'active' ? 'active' : 'disabled'}`}>{draft.status === 'active' ? 'Active' : 'Inactive'}</em>
          </section>
        ) : (
          <section className="settings-photo-card">
            <strong>Profile Photo</strong>
            <div className="settings-photo-control">
              <div className="settings-photo-avatar">
                {draft.photoDataUrl
                  ? <img src={draft.photoDataUrl} alt="Profile preview" />
                  : <Icon name="user" size={23} />}
                <label className="settings-photo-camera" aria-label="Upload profile photo">
                  <Icon name="camera" size={10} />
                  <input type="file" accept="image/*" onChange={selectPhoto} />
                </label>
              </div>
            </div>
            <small>Tap the camera icon to add a profile photo.</small>
          </section>
        )}

        <section className="settings-personal-card">
          <h2>Personal Information</h2>
          <label className="settings-icon-field">
            <Icon name="user" size={13} />
            <span><small>Full Name *</small><input autoComplete="name" value={draft.name} onChange={update('name')} placeholder="Enter full name" /></span>
          </label>
          <label className="settings-icon-field">
            <Icon name="mail" size={13} />
            <span><small>Email Address *</small><input autoComplete="email" type="email" value={draft.email} onChange={update('email')} placeholder="Enter email address" /></span>
          </label>
          <label className="settings-icon-field">
            <Icon name="phone" size={13} />
            <span><small>Phone Number *</small><input autoComplete="tel" type="tel" value={draft.phone} onChange={update('phone')} placeholder="Enter phone number" /></span>
          </label>
          {isRider && <>
            <label className="settings-icon-field">
              <Icon name="key" size={13} />
              <span><small>License Number *</small><input value={draft.licenseNumber} onChange={update('licenseNumber')} placeholder="Enter license number" /></span>
            </label>
            <label className="settings-icon-field">
              <Icon name="truck" size={13} />
              <span><small>License Plate *</small><input value={draft.plate} onChange={update('plate')} placeholder="Enter license plate" /></span>
            </label>
          </>}
          {role === 'admin' && (
            <label className="settings-icon-field">
              <Icon name="shield" size={13} />
              <span><small>Role *</small><select value={draft.role} onChange={update('role')}><option>Administrator</option><option>Manager</option><option>Staff</option></select></span>
              <Icon name="chevron-down" size={12} />
            </label>
          )}
          {isEditing && (
            <label className="settings-icon-field">
              <Icon name="calendar" size={13} />
              <span><small>Date joined</small><input readOnly value={displayDate(draft.createdAt)} /></span>
            </label>
          )}
        </section>

        {!isEditing && (
          <section className="settings-status-form-card">
            <h2>Account Status</h2>
            <div className="settings-status-options">
              {[['active', 'Active'], ['inactive', 'Inactive']].map(([value, label]) => (
                <label key={value} className={draft.status === value ? 'selected' : ''}>
                  <input type="radio" name="account-status" value={value} checked={draft.status === value} onChange={update('status')} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </section>
        )}

        {isEditing && (
          <section className="settings-status-help-card">
            <strong>Account Status</strong>
            <p>This user can sign in and use the app. Disabling the account blocks sign-in without deleting any of their data.</p>
          </section>
        )}

        {!isEditing && (
          <section className="settings-account-info-card">
            <h2>Account Information</h2>
            <div>
              <span><Icon name="calendar" size={12} /><small>Date Created</small><strong>Today, 9:41 AM</strong></span>
              <span><Icon name="logout" size={12} /><small>Last Login</small><strong>Not yet logged in</strong></span>
            </div>
            <p><Icon name="info" size={12} /> The {role === 'admin' ? 'admin' : roleTitle.toLowerCase()} will be able to log in after being created.</p>
          </section>
        )}

        {error && <p className="settings-form-error" role="alert">{error}</p>}
        <div className="settings-account-form-actions">
          <button type="submit" className="settings-primary-button"><Icon name="check-circle" size={13} /> {isEditing ? 'Save changes' : `Save ${roleTitle}`}</button>
          <button type="button" className="settings-secondary-button" onClick={() => navigate(-1)}>Cancel</button>
        </div>
      </form>

      {savedName && (
        <Modal
          title={isEditing ? 'Changes Saved' : `${roleTitle} Added Successfully!`}
          buttonLabel="Done"
          onClose={finish}
          secondaryLabel={!isEditing ? `Add Another ${roleTitle}` : undefined}
          onSecondary={addAnother}
        >
          {isEditing
            ? `${savedName}'s account details have been updated successfully.`
            : `The new ${roleTitle.toLowerCase()} has been created and can now log in to the system.`}
        </Modal>
      )}
    </SettingsPageLayout>
  )
}
