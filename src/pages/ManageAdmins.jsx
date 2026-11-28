import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import StatusBar from '../components/StatusBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

const admins = [
  { id: 'ADM-001', name: 'Mark Aquino', role: 'Super Admin', email: 'mark.aquino@aquatrack.ph', phone: '0917-111-2233', status: 'Active', lastLogin: 'Today, 8:12 AM' },
  { id: 'ADM-002', name: 'Grace Villanueva', role: 'Admin', email: 'grace.villanueva@aquatrack.ph', phone: '0917-222-3344', status: 'Active', lastLogin: 'Today, 7:45 AM' },
  { id: 'ADM-003', name: 'Dennis Ramos', role: 'Admin', email: 'dennis.ramos@aquatrack.ph', phone: '0917-333-4455', status: 'Active', lastLogin: 'Yesterday, 6:20 PM' },
  { id: 'ADM-004', name: 'Lorna Pascual', role: 'Staff', email: 'lorna.pascual@aquatrack.ph', phone: '0917-444-5566', status: 'Inactive', lastLogin: 'Nov 20, 2024' },
]

export default function ManageAdmins() {
  const navigate = useNavigate()
  const { admins } = useSimulation()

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
              <div className="subpage-title">Manage Admins</div>
              <div className="subpage-sub">{admins.length} admin accounts</div>
            </div>
          </div>
          <button className="header-add-btn" onClick={() => navigate('/admin/add-admin')} aria-label="Add admin">
            <Icon name="plus" size={18} />
          </button>
        </header>
      </div>

      <main className="screen-content">
        <div className="user-list">
          {admins.map((admin) => (
            <div key={admin.id} className="user-card-admin">
              <div className="user-card-row">
                <div className="user-card-avatar admin-avatar">
                  <Icon name="shield" size={20} />
                </div>
                <div className="user-card-info">
                  <div className="user-card-id-row">
                    <div className="user-card-name">{admin.name}</div>
                    <div className="user-card-id">{admin.id}</div>
                  </div>
                  <div className="user-card-contact">
                    <Icon name="mail" size={12} color="#94a3b8" />
                    <span>{admin.email}</span>
                  </div>
                  <div className="user-card-contact">
                    <Icon name="phone" size={12} color="#94a3b8" />
                    <span>{admin.phone}</span>
                  </div>
                </div>
                <div className="user-card-status">
                  <span className={`status-pill ${admin.status.toLowerCase()}`}>{admin.status}</span>
                  <div className="user-card-role">{admin.role}</div>
                </div>
              </div>
              <div className="user-card-footer">
                <div className="user-card-meta">
                  <Icon name="clock" size={12} color="#6b758c" />
                  <span>Last login: {admin.lastLogin}</span>
                </div>
                <button className="user-card-action" onClick={() => navigate('/admin/edit-account/' + admin.id, { state: { account: admin } })}>
                  <Icon name="edit" size={13} />
                  Edit
                </button>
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