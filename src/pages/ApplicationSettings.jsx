import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import SettingsPageLayout from '../components/SettingsPageLayout.jsx'
import { useSimulation } from '../context/SimulationContext.jsx'

const preferences = [
  { id: 'darkMode', title: 'Dark mode', description: 'Switch app appearance', icon: 'moon', group: 'appearance' },
  { id: 'pushNotifications', title: 'Push Notifications', description: 'Get updates on your device', icon: 'bell', group: 'notifications' },
  { id: 'emailNotifications', title: 'Email', description: 'Get updates by email', icon: 'mail', group: 'notifications' },
]

export default function ApplicationSettings() {
  const { applicationSettings, updatePreferenceSettings } = useSimulation()
  const [languageOpen, setLanguageOpen] = useState(false)

  const toggle = (id) => updatePreferenceSettings('applicationSettings', {
    ...applicationSettings,
    [id]: !applicationSettings[id],
  })

  const selectLanguage = (language) => {
    updatePreferenceSettings('applicationSettings', { ...applicationSettings, language })
    setLanguageOpen(false)
  }

  const renderToggle = (option) => (
    <div className="settings-preference-row" key={option.id}>
      <span className="settings-preference-icon"><Icon name={option.icon} size={15} /></span>
      <span className="settings-preference-copy"><strong>{option.title}</strong><small>{option.description}</small></span>
      <button type="button" role="switch" aria-checked={applicationSettings[option.id]} aria-label={option.title} className={`settings-switch ${applicationSettings[option.id] ? 'on' : ''}`} onClick={() => toggle(option.id)}><span /></button>
    </div>
  )

  return (
    <SettingsPageLayout title="Application Settings" subtitle="" showBottomNav={false}>
      <section className="settings-preference-section">
        <h2>APPEARANCE</h2>
        <div className="settings-preference-card">
          {renderToggle(preferences[0])}
          <button className="settings-preference-row settings-language-row" onClick={() => setLanguageOpen(true)}>
            <span className="settings-preference-icon"><Icon name="globe" size={15} /></span>
            <span className="settings-preference-copy"><strong>Language</strong><small>{applicationSettings.language}</small></span>
            <Icon name="chevron-right" size={13} />
          </button>
        </div>
      </section>
      <section className="settings-preference-section">
        <h2>NOTIFICATIONS</h2>
        <div className="settings-preference-card">{preferences.slice(1).map(renderToggle)}</div>
      </section>
      {languageOpen && (
        <Modal title="Language" buttonLabel="Done" onClose={() => setLanguageOpen(false)} secondaryLabel="Cancel" onSecondary={() => setLanguageOpen(false)}>
          <div className="settings-language-options">
            {['English (US)', 'Filipino'].map((language) => (
              <button className={applicationSettings.language === language ? 'selected' : ''} key={language} onClick={() => selectLanguage(language)}>
                <span>{language}</span>{applicationSettings.language === language && <Icon name="check" size={13} />}
              </button>
            ))}
          </div>
        </Modal>
      )}
    </SettingsPageLayout>
  )
}
