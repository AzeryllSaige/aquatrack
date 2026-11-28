import { useNavigate } from 'react-router-dom'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Placeholder({ title }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  return (
    <div className="screen">
      <div className="screen-header">
        <StatusBar />
        <header className="admin-header">
          <div className="admin-top">
            <div className="admin-logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0b6e99" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
              </svg>
            </div>
            <div>
              <div className="admin-brand-name">AquaTrack</div>
              <div className="admin-brand-tag">{title}</div>
            </div>
          </div>
          <div className="admin-greet">
            <div className="admin-greet-name">Admin Panel</div>
            <div className="admin-greet-sub">{title} settings</div>
          </div>
        </header>
      </div>
      <main className="screen-content">
        <div className="placeholder">
          <h1>{title}</h1>
          <p>This screen hasn't been built yet.</p>
          {title === 'Profile' && (
            <>
              <p style={{ marginTop: 16 }}>Signed in as <strong>{user?.email}</strong></p>
              <button className="logout-btn" onClick={async () => { await logout(); navigate('/login', { replace: true }) }}>
                Log out
              </button>
            </>
          )}
        </div>
      </main>
      <div className="screen-footer">
        <BottomNav />
      </div>
    </div>
  )
}
