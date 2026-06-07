import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import RiskEngine from './pages/RiskEngine'
import AlertGenerator from './pages/AlertGenerator'
import DispatchCenter from './pages/DispatchCenter'
import Impact from './pages/Impact'
import Demo from './pages/Demo'

export default function App() {
  return (
    <div className="min-h-screen bg-[#060f17]">
      <Navbar />
      <Routes>
        <Route path="/"              element={<Landing />} />
        <Route path="/dashboard"     element={<Dashboard />} />
        <Route path="/risk-engine"   element={<RiskEngine />} />
        <Route path="/alert"         element={<AlertGenerator />} />
        <Route path="/dispatch"      element={<DispatchCenter />} />
        <Route path="/impact"        element={<Impact />} />
        <Route path="/demo"          element={<Demo />} />
      </Routes>
    </div>
  )
}