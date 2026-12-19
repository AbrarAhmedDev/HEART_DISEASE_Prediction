import { useState } from 'react'
import {
  Palette,
  LayoutGrid,
  Sparkles,
  RotateCcw,
  Check,
  Monitor
} from 'lucide-react'
import {
  SURFACE_THEMES,
  THEME_PRESETS,
  DEFAULT_SETTINGS,
  loadAppearanceSettings,
  saveAppearanceSettings
} from '../utils/themeSettings'

export default function Settings() {
  const [settings, setSettings] = useState(() => loadAppearanceSettings())

  const updateSetting = (key, value) => {
    const next = { ...settings, [key]: value }
    setSettings(next)
    saveAppearanceSettings(next)
  }

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS)
    saveAppearanceSettings(DEFAULT_SETTINGS)
  }

  return (
    <div className="settings-page">
      <div className="page-heading settings-top">
        <div>
          <h2>Appearance & Color Themes</h2>
          <p>Customize theme mode, clinical color palette, layout density, and motion.</p>
        </div>

        <button type="button" className="secondary-button" onClick={handleReset}>
          <RotateCcw size={16} /> Reset Defaults
        </button>
      </div>

      <div className="settings-grid">
        {/* 1. 5 Surface / Background Themes */}
        <section className="about-card settings-card">
          <div className="settings-card-header">
            <div className="stat-icon blue">
              <Monitor size={20} />
            </div>
            <div>
              <h3>Theme Mode</h3>
              <p>Choose from 5 light, dark, and clinical surface themes.</p>
            </div>
          </div>

          <div className="theme-preset-grid">
            {SURFACE_THEMES.map((theme) => {
              const isSelected = settings.mode === theme.id
              return (
                <button
                  key={theme.id}
                  type="button"
                  className={`theme-preset-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => updateSetting('mode', theme.id)}
                >
                  <span
                    className="theme-swatch surface-swatch"
                    style={{
                      background: `linear-gradient(135deg, ${theme.previewBg} 50%, ${theme.previewCard} 50%)`
                    }}
                  >
                    {isSelected && <Check size={14} color="var(--primary)" />}
                  </span>
                  <span className="theme-preset-name">{theme.name}</span>
                </button>
              )
            })}
          </div>
        </section>

        {/* 2. 5 Accent Color Presets */}
        <section className="about-card settings-card">
          <div className="settings-card-header">
            <div className="stat-icon purple">
              <Palette size={20} />
            </div>
            <div>
              <h3>Accent Color Presets</h3>
              <p>Choose from 5 medical and clinical accent palettes.</p>
            </div>
          </div>

          <div className="theme-preset-grid">
            {THEME_PRESETS.map((preset) => {
              const isSelected = settings.accent === preset.id
              return (
                <button
                  key={preset.id}
                  type="button"
                  className={`theme-preset-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => updateSetting('accent', preset.id)}
                >
                  <span
                    className="theme-swatch"
                    style={{ background: preset.swatch }}
                  >
                    {isSelected && <Check size={14} color="#fff" />}
                  </span>
                  <span className="theme-preset-name">{preset.name}</span>
                </button>
              )
            })}
          </div>
        </section>

        {/* 3. Layout Density */}
        <section className="about-card settings-card">
          <div className="settings-card-header">
            <div className="stat-icon green">
              <LayoutGrid size={20} />
            </div>
            <div>
              <h3>Interface Density</h3>
              <p>Adjust card padding and form spacing for faster data entry.</p>
            </div>
          </div>

          <div className="segmented-control">
            <button
              type="button"
              className={`segment-btn ${settings.density === 'comfortable' ? 'active' : ''}`}
              onClick={() => updateSetting('density', 'comfortable')}
            >
              Comfortable
            </button>
            <button
              type="button"
              className={`segment-btn ${settings.density === 'compact' ? 'active' : ''}`}
              onClick={() => updateSetting('density', 'compact')}
            >
              Compact
            </button>
          </div>
        </section>

        {/* 4. Motion & Animations */}
        <section className="about-card settings-card">
          <div className="settings-card-header">
            <div className="stat-icon orange">
              <Sparkles size={20} />
            </div>
            <div>
              <h3>Motion & Animations</h3>
              <p>Enable or disable floating icons, page transitions, and status pulse.</p>
            </div>
          </div>

          <label className="toggle-row">
            <span>{settings.motion ? 'Animations Enabled' : 'Static Interface (Reduced Motion)'}</span>
            <input
              type="checkbox"
              checked={settings.motion}
              onChange={(e) => updateSetting('motion', e.target.checked)}
            />
            <span className="toggle-switch" />
          </label>
        </section>
      </div>
    </div>
  )
}