import { useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import StatusBar from './StatusBar.jsx'
import BottomNav from './BottomNav.jsx'

export default function SettingsPageLayout({ title, subtitle, children, action, contentClassName = '', showBottomNav = true, backTo = null }) {
  const navigate = useNavigate()

  return (
    <div className="screen settings-screen">
      <div className="settings-screen-header">
        <StatusBar />
        <header className="settings-page-heading">
          <div className="settings-page-title-wrap">
            <button className="settings-back-button" onClick={() => backTo ? navigate(backTo, { replace: true }) : navigate(-1)} aria-label="Go back">
              <Icon name="arrow-left" size={17} />
            </button>
            <div className="settings-page-title-copy">
              <h1>{title}</h1>
              {subtitle && <p>{subtitle}</p>}
            </div>
          </div>
          {action}
        </header>
      </div>
      <main className={`settings-screen-content ${contentClassName}`}>{children}</main>
      {showBottomNav && <div className="screen-footer"><BottomNav /></div>}
    </div>
  )
}
