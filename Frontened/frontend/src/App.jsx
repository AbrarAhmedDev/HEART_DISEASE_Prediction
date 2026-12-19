import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Prediction from './pages/Prediction'
import About from './pages/About'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import { applyAppearanceSettings, loadAppearanceSettings } from './utils/themeSettings'

export default function App() {
  useEffect(() => {
    applyAppearanceSettings(loadAppearanceSettings())
  }, [])

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/prediction" element={<Prediction />} />
            <Route path="/about" element={<About />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}