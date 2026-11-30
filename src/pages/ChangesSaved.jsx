import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'

export default function ChangesSaved() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const account = state?.account
  const role = state?.role || 'Admin'

  return (
    <div className="screen settings-screen changes-saved-screen">
      <div className="settings-screen-header">
        <StatusBar />
        <header className="settings-page-heading">
          <div className="settings-page-title-wrap">
            <button className="settings-back-button" onClick={() => navigate('/admin/manage-admins')} aria-label="Back to admins"><Icon name="arrow-left" size={17} /></button>
            <div className="settings-page-title-copy"><h1>Changes Saved</h1></div>
          </div>
        </header>
      </div>
      <main className="settings-screen-content changes-saved-content">
        <section className="changes-saved-card">
          <span className="changes-saved-icon"><Icon name="check" size={22} /></span>
          <h2>Changes saved</h2>
          <p>{account ? `${account.name}'s ${role.toLowerCase()} details have been updated successfully.` : 'Account details have been updated successfully.'}</p>
          {account && (
            <div className="changes-saved-details">
              <div><span>{role}</span><strong>{account.name}</strong></div>
              <div><span>Email</span><strong>{account.email}</strong></div>
              <div><span>Phone</span><strong>{account.phone}</strong></div>
            </div>
          )}
          <button className="settings-primary-button settings-full-button" onClick={() => navigate(account ? `/admin/user-details/${role === 'Rider' ? 'rider' : role === 'Customer' ? 'customer' : 'admin'}/${account.id}` : '/admin/manage-users')}>Done</button>
        </section>
      </main>
    </div>
  )
}
