import { useState } from 'react'
import { motion } from 'framer-motion'
import { Droplets, CloudRain, Thermometer, AlertTriangle, Activity } from 'lucide-react'
import { DISTRICTS } from '../data/districts'
import { scoreDistrict, riskBadgeClass, riskColor } from '../data/riskEngine'

// ── small stat card ──
function StatCard({ label, value, unit, icon, color }) {
  return (
    <div className="glass-card p-4 flex items-center gap-4">
      <div className={`p-2.5 rounded-xl ${color}`}>{icon}</div>
      <div>
        <p className="text-xs text-gray-500 mb-0.5">{label}</p>
        <p className="font-display font-bold text-white text-xl">
          {value}<span className="text-sm text-gray-400 ml-1">{unit}</span>
        </p>
      </div>
    </div>
  )
}

// ── risk score bar ──
function RiskBar({ label, score, level }) {
  const colors = {
    LOW:      'bg-green-500',
    MODERATE: 'bg-yellow-500',
    HIGH:     'bg-orange-500',
    CRITICAL: 'bg-red-500',
  }
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400">{label}</span>
        <span className={riskColor(level) + ' font-semibold'}>{level} ({score})</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${colors[level]}`}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

// ── district card in grid ──
function DistrictCard({ district, scores, selected, onClick }) {
  const levelColors = {
    LOW:      'border-green-500/30',
    MODERATE: 'border-yellow-500/30',
    HIGH:     'border-orange-500/30',
    CRITICAL: 'border-red-500/30',
  }
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`glass-card p-4 text-left w-full transition-all duration-200
        ${selected ? 'ring-2 ring-aqua-400 ' + levelColors[scores.overallLevel] : levelColors[scores.overallLevel]}
        ${scores.overallLevel === 'CRITICAL' ? 'shadow-lg shadow-red-500/10' : ''}
      `}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="font-display font-semibold text-white">{district.name}</p>
          <p className="text-xs text-gray-500">{district.state}</p>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${riskBadgeClass(scores.overallLevel)}`}>
          {scores.overallLevel}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
        <span>🌧 {district.rainfall_mm} mm</span>
        <span>🌊 {district.river_level_m} m</span>
        <span>🌱 {district.soil_moisture_pct}%</span>
        <span>💧 {district.groundwater_level_m} m</span>
      </div>
    </motion.button>
  )
}

export default function Dashboard() {
  const [selectedId, setSelectedId] = useState('gurdaspur')

  // score all districts
  const scored = DISTRICTS.map(d => ({ ...d, scores: scoreDistrict(d) }))
  const selected = scored.find(d => d.id === selectedId)

  // summary counts
  const criticalCount  = scored.filter(d => d.scores.overallLevel === 'CRITICAL').length
  const highCount      = scored.filter(d => d.scores.overallLevel === 'HIGH').length
  const activeAlerts   = criticalCount + highCount

  return (
    <main className="min-h-screen pt-20 pb-12 px-4 max-w-7xl mx-auto">

      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="section-label mb-1">Live Dashboard</p>
        <h1 className="font-display font-bold text-3xl text-white">
          Water Crisis Monitor
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Pilot districts — Punjab & Rajasthan · Updated 2 min ago
        </p>
      </motion.div>

      {/* ── Summary strip ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Districts Monitored</p>
          <p className="font-display font-bold text-3xl text-white">5</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Active Alerts</p>
          <p className="font-display font-bold text-3xl text-red-400">{activeAlerts}</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Critical Zones</p>
          <p className={`font-display font-bold text-3xl text-red-400 ${criticalCount > 0 ? 'critical-blink' : ''}`}>
            {criticalCount}
          </p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Alerts Sent Today</p>
          <p className="font-display font-bold text-3xl text-aqua-400">8</p>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* ── District grid ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <p className="section-label mb-3">Select District</p>
          <div className="flex flex-col gap-3">
            {scored.map(d => (
              <DistrictCard
                key={d.id}
                district={d}
                scores={d.scores}
                selected={d.id === selectedId}
                onClick={() => setSelectedId(d.id)}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Detail panel ── */}
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >

            {/* District header */}
            <div className="glass-card p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="font-display font-bold text-2xl text-white">
                    {selected.name}
                  </h2>
                  <p className="text-gray-400 text-sm">{selected.state}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${riskBadgeClass(selected.scores.overallLevel)}`}>
                  {selected.scores.overallLevel === 'CRITICAL' && '🚨 '}
                  {selected.scores.overallLevel}
                </span>
              </div>

              {/* Sensor readings */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <StatCard
                  label="Rainfall"
                  value={selected.rainfall_mm}
                  unit="mm"
                  icon={<CloudRain className="w-4 h-4 text-blue-400" />}
                  color="bg-blue-500/10"
                />
                <StatCard
                  label="River Level"
                  value={selected.river_level_m}
                  unit="m"
                  icon={<Activity className="w-4 h-4 text-aqua-400" />}
                  color="bg-aqua-500/10"
                />
                <StatCard
                  label="Soil Moisture"
                  value={selected.soil_moisture_pct}
                  unit="%"
                  icon={<Thermometer className="w-4 h-4 text-green-400" />}
                  color="bg-green-500/10"
                />
                <StatCard
                  label="Groundwater"
                  value={selected.groundwater_level_m}
                  unit="m"
                  icon={<Droplets className="w-4 h-4 text-purple-400" />}
                  color="bg-purple-500/10"
                />
              </div>
            </div>

            {/* Risk scores */}
            <div className="glass-card p-5">
              <p className="section-label mb-4">AI Risk Scores</p>
              <div className="flex flex-col gap-4">
                <RiskBar
                  label="🌊 Flood Risk"
                  score={selected.scores.flood}
                  level={selected.scores.floodLevel}
                />
                <RiskBar
                  label="🌵 Drought Risk"
                  score={selected.scores.drought}
                  level={selected.scores.droughtLevel}
                />
                <RiskBar
                  label="💧 Groundwater Stress"
                  score={selected.scores.groundwater}
                  level={selected.scores.groundwaterLevel}
                />
              </div>
            </div>

            {/* Alert recommendation */}
            <div className={`glass-card p-5 border ${
              selected.scores.overallLevel === 'CRITICAL' ? 'border-red-500/40 bg-red-500/5' :
              selected.scores.overallLevel === 'HIGH'     ? 'border-orange-500/40 bg-orange-500/5' :
              'border-aqua-500/20'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className={`w-4 h-4 ${
                  selected.scores.overallLevel === 'CRITICAL' ? 'text-red-400' :
                  selected.scores.overallLevel === 'HIGH'     ? 'text-orange-400' :
                  'text-aqua-400'
                }`} />
                <p className="section-label">System Recommendation</p>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {selected.scores.overallLevel === 'CRITICAL' &&
                  `🚨 Immediate action required in ${selected.name}. Dispatch alerts to all gram panchayats, ASHA workers and SHG leaders. Activate district emergency response.`}
                {selected.scores.overallLevel === 'HIGH' &&
                  `⚠️ High risk detected in ${selected.name}. Notify panchayat leaders and prepare community response. Monitor every 30 minutes.`}
                {selected.scores.overallLevel === 'MODERATE' &&
                  `🟡 Moderate risk in ${selected.name}. Send advisory alerts to ASHA workers. Continue monitoring.`}
                {selected.scores.overallLevel === 'LOW' &&
                  `✅ ${selected.name} is currently stable. Routine monitoring active.`}
              </p>
            </div>

          </motion.div>
        )}
      </div>
    </main>
  )
}