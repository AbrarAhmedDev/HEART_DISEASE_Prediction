export const SURFACE_THEMES = [
  {
    id: 'clinical-light',
    name: 'Clinical Light',
    previewBg: '#f3f6fc',
    previewCard: '#ffffff'
  },
  {
    id: 'dark-slate',
    name: 'Dark Slate',
    previewBg: '#0b1120',
    previewCard: '#111827'
  },
  {
    id: 'midnight-navy',
    name: 'Midnight Navy',
    previewBg: '#070f24',
    previewCard: '#0f1c3d'
  },
  {
    id: 'warm-ivory',
    name: 'Warm Ivory',
    previewBg: '#faf7f2',
    previewCard: '#ffffff'
  },
  {
    id: 'soft-mint',
    name: 'Soft Mint',
    previewBg: '#eef8f5',
    previewCard: '#ffffff'
  }
]

export const THEME_PRESETS = [
  {
    id: 'clinical-blue',
    name: 'Clinical Blue',
    primary: '#2563eb',
    primaryDark: '#1d4ed8',
    accent: '#7c3aed',
    swatch: 'linear-gradient(135deg, #2563eb, #7c3aed)'
  },
  {
    id: 'emerald-health',
    name: 'Emerald Health',
    primary: '#059669',
    primaryDark: '#047857',
    accent: '#0d9488',
    swatch: 'linear-gradient(135deg, #059669, #0d9488)'
  },
  {
    id: 'crimson-cardio',
    name: 'Crimson Cardio',
    primary: '#e11d48',
    primaryDark: '#be123c',
    accent: '#f43f5e',
    swatch: 'linear-gradient(135deg, #e11d48, #f43f5e)'
  },
  {
    id: 'royal-indigo',
    name: 'Royal Indigo',
    primary: '#4f46e5',
    primaryDark: '#4338ca',
    accent: '#0284c7',
    swatch: 'linear-gradient(135deg, #4f46e5, #0284c7)'
  },
  {
    id: 'amber-vital',
    name: 'Amber Vital',
    primary: '#d97706',
    primaryDark: '#b45309',
    accent: '#ea580c',
    swatch: 'linear-gradient(135deg, #d97706, #ea580c)'
  }
]

export const DEFAULT_SETTINGS = {
  mode: 'clinical-light',
  accent: 'clinical-blue',
  density: 'comfortable',
  motion: true
}

const STORAGE_KEY = 'cardioai_appearance_settings'

export function loadAppearanceSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw)
    // Migrate older 'light'/'dark' saved values if present
    if (parsed.mode === 'light') parsed.mode = 'clinical-light'
    if (parsed.mode === 'dark') parsed.mode = 'dark-slate'
    return { ...DEFAULT_SETTINGS, ...parsed }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function applyAppearanceSettings(settings) {
  const root = document.documentElement
  const preset =
    THEME_PRESETS.find((item) => item.id === settings.accent) || THEME_PRESETS[0]

  root.setAttribute('data-theme', settings.mode)
  root.setAttribute('data-density', settings.density)
  root.setAttribute('data-motion', settings.motion ? 'on' : 'off')

  root.style.setProperty('--primary', preset.primary)
  root.style.setProperty('--primary-dark', preset.primaryDark)
  root.style.setProperty('--accent', preset.accent)
}

export function saveAppearanceSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  applyAppearanceSettings(settings)
}