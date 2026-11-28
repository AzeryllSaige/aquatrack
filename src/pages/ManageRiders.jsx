import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function ManageRiders() {
  const navigate = useNavigate()
  const { riders } = useSimulation()

  const pillFor = (status) => {
    if (status === 'On Delivery') return 'out-for-delivery'
    if (status === 'Available') return 'delivered'
    return 'placed'
  }

  return (
    <div className="screen">
      <div className="screen-header">
        <StatusBar />
        <header className="subpage-header">
          <div className="subpage-header-left">
            <button className="back-btn" onClick={() => navigate(-1)} aria-label="Go back">
              <Icon name="arrow-left" size={18} />
            </button>
            <div className="subpage-title-group">
              <div className="subpage-title">Manage Riders</div>
              <div className="subpage-sub">{riders.length} riders registered</div>
            </div>
          </div>
          <button className="header-add-btn" onClick={() => navigate('/admin/add-rider')} aria-label="Add rider">
            <Icon name="plus" size={18} />
          </button>
        </header>
      </div>

      <main className="screen-content">
        <div className="user-list">
          {riders.map((rider) => (
            <div key={rider.id} className="user-card-admin">
              <div className="user-card-row">
                <div className="user-card-avatar rider-avatar">
                  <Icon name="bike" size={20} />
                </div>
                <div className="user-card-info">
                  <div className="user-card-id-row">
                    <div className="user-card-name">{rider.name}</div>
                    <div className="user-card-id">{rider.id}</div>
                  </div>
                  <div className="user-card-contact">
                    <Icon name="truck" size={12} color="#94a3b8" />
                    <span>{rider.vehicle} · {rider.plate}</span>
                  </div>
                  <div className="user-card-contact">
                    <Icon name="phone" size={12} color="#94a3b8" />
                    <span>{rider.phone}</span>
                  </div>
                </div>
                <div className="user-card-status">
                  <span className={`status-pill ${pillFor(rider.status)}`}>{rider.status}</span>
                  <div className="user-card-role">
                    <Icon name="star" size={11} color="#d97706" /> {rider.rating}
                  </div>
                </div>
              </div>
              <div className="user-card-footer">
                <div className="user-card-meta">
                  <Icon name="package" size={12} color="#6b758c" />
                  <span>{rider.deliveries} deliveries</span>
                </div>
                <div className="user-card-actions">
                  <button className="user-card-action" onClick={() => navigate('/admin/rider-notifications/' + rider.id, { state: { rider } })}>
                    <Icon name="bell" size={13} />
                    Notify
                  </button>
                  <button className="user-card-action" onClick={() => navigate('/admin/edit-rider/' + rider.id, { state: { rider } })}>
                    <Icon name="edit" size={13} />
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <div className="screen-footer">
        <BottomNav />
      </div>
    </div>
  )
}