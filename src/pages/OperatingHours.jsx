import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

export default function OperatingHours() {
  const { operatingHours, updateOperatingHours } = useSimulation()
  const [draft, setDraft] = useState(() => operatingHours.map((day) => ({ ...day })))
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const updateDay = (id, changes) => {
    setDraft((current) => current.map((day) => day.id === id ? { ...day, ...changes } : day))
    if (Object.prototype.hasOwnProperty.call(changes, 'enabled')) {
      updateOperatingHours(id, { enabled: changes.enabled })
    }
    setSaved(false)
    setError('')
  }

  const save = () => {
    const invalid = draft.find((day) => day.enabled && day.closesAt <= day.opensAt)
    if (invalid) {
      setError(`${invalid.label}: closing time must be later than opening time.`)
      return
    }
    draft.forEach(({ id, ...hours }) => updateOperatingHours(id, hours))
    setSaved(true)
  }

  return (
    <SettingsPageLayout title="Operating Hours" subtitle="" showBottomNav={false} contentClassName="settings-hours-page">
      <div className="settings-hours-list">
        {draft.map((day) => (
          <section className={`settings-hours-card ${day.enabled ? '' : 'closed'}`} key={day.id}>
            <div className="settings-hours-day">
              <strong>{day.label}</strong>
              <small>{day.enabled ? 'Open' : 'Closed'}</small>
            </div>
            {day.enabled ? (
              <div className="settings-hours-time">
                <input aria-label={`${day.label} opening time`} type="time" value={day.opensAt} onChange={(event) => updateDay(day.id, { opensAt: event.target.value })} />
                <input aria-label={`${day.label} closing time`} type="time" value={day.closesAt} onChange={(event) => updateDay(day.id, { closesAt: event.target.value })} />
              </div>
            ) : <div className="settings-hours-time settings-hours-closed"><span>Closed all day</span></div>}
            <button
              type="button"
              role="switch"
              aria-checked={day.enabled}
              aria-label={`${day.enabled ? 'Close' : 'Open'} ${day.label}`}
              className={`settings-switch ${day.enabled ? 'on' : ''}`}
              onClick={() => updateDay(day.id, { enabled: !day.enabled })}
            ><span /></button>
          </section>
        ))}
      </div>
      {error && <p className="settings-form-error" role="alert">{error}</p>}
      <button className="settings-primary-button settings-full-button" onClick={save}><Icon name="check" size={15} /> Save Changes</button>
      {saved && <Modal title="Saved Changes" buttonLabel="Done" onClose={() => setSaved(false)}>Your operating hours have been saved.</Modal>}
    </SettingsPageLayout>
  )
}
