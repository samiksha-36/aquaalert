import { useState } from 'react'
import { motion } from 'framer-motion'
import { Database, ShieldCheck, Brain, Bell, CheckCircle, Send, ArrowRight } from 'lucide-react'
import { DISTRICTS } from '../data/districts'
import { scoreDistrict, riskBadgeClass, riskColor } from '../data/riskEngine'

// ── Pipeline node ──
function PipelineNode({ icon, title, desc, status, index, active }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`glass-card p-4 flex gap-4 items-start relative
        ${active ? 'border-aqua-500/50 shadow-lg shadow-aqua-500/10' : ''}`}
    >
      {/* connector line */}
      {index < 6 && (
        <div className="absolute left-8 -bottom-6 w-0.5 h-6 bg-aqua-500/20 z-10" />
      )}

      <div className={`p-2.5 rounded-xl shrink-0 ${active ? 'bg-aqua-500/20 node-active' : 'bg-white/5'}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <p className="font-display font-semibold text-white text-sm">{title}</p>
          <span className={`text-xs px-2 py-0.5 rounded-full font-mono
            ${status === 'ACTIVE'    ? 'bg-green-500/20 text-green-400' :
              status === 'COMPLETE'  ? 'bg-aqua-500/20 text-aqua-400'  :
              'bg-white/5 text-gray-500'}`}>
            {status}
          </span>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  )
}

// ── Formula card ──
function FormulaCard({ title, formula, color, items }) {
  return (
    <div className={`glass-card p-5 border ${color}`}>
      <p className="font-display font-semibold text-white mb-2">{title}</p>
      <div className="bg-black/30 rounded-lg px-4 py-3 font-mono text-xs text-aqua-300 mb-3">
        {formula}
      </div>
      <ul className="space-y-1">
        {items.map(item => (
          <li key={item} className="text-xs text-gray-400 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-aqua-500 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

const PIPELINE_NODES = [
  {
    icon: <Database className="w-5 h-5 text-aqua-400" />,
    title: 'Data Ingestion',
    desc: 'Pulls live feeds from IMD rainfall API, CWC river level WRIS, ISRO MOSDAC soil moisture satellite and CGWB groundwater portal.',
    status: 'COMPLETE',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-aqua-400" />,
    title: 'Validation',
    desc: 'Checks for missing values, sensor anomalies and out-of-range readings. Flags stale data older than 3 hours.',
    status: 'COMPLETE',
  },
  {
    icon: <Database className="w-5 h-5 text-purple-400" />,
    title: 'Context Retrieval',
    desc: 'Fetches historical baselines from pgvector store — 10-year rainfall averages, historical groundwater depths and seasonal norms per district.',
    status: 'COMPLETE',
  },
  {
    icon: <Brain className="w-5 h-5 text-yellow-400" />,
    title: 'Risk Analysis',
    desc: 'Runs weighted scoring model across flood, drought and groundwater dimensions. Applies district-specific thresholds.',
    status: 'ACTIVE',
  },
  {
    icon: <Bell className="w-5 h-5 text-orange-400" />,
    title: 'Alert Generation',
    desc: 'Gemini 2.5 Flash generates plain-language alerts in English, Hindi, Punjabi and Rajasthani based on risk scores and receiver type.',
    status: 'ACTIVE',
  },
  {
    icon: <CheckCircle className="w-5 h-5 text-green-400" />,
    title: 'Confidence Check',
    desc: 'Validates alert coherence and accuracy. Alerts below 60% confidence are flagged for human review before dispatch.',
    status: 'PENDING',
  },
  {
    icon: <Send className="w-5 h-5 text-aqua-400" />,
    title: 'Format & Dispatch',
    desc: 'Routes alerts to WhatsApp Business API (primary) and Twilio SMS (fallback). Logs delivery status to dashboard.',
    status: 'PENDING',
  },
]

export default function RiskEngine() {
  const [activeDistrict, setActiveDistrict] = useState('gurdaspur')
  const district = DISTRICTS.find(d => d.id === activeDistrict)
  const scores   = scoreDistrict(district)

  return (
    <main className="min-h-screen pt-20 pb-12 px-4 max-w-7xl mx-auto">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="section-label mb-1">AI Pipeline</p>
        <h1 className="font-display font-bold text-3xl text-white">
          Risk Scoring Engine
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          LangGraph-style 7-node pipeline · Structured for Gemini 2.5 Flash integration
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* ── Pipeline visual ── */}
        <div className="lg:col-span-1">
          <p className="section-label mb-4">Pipeline Nodes</p>
          <div className="flex flex-col gap-6">
            {PIPELINE_NODES.map((node, i) => (
              <PipelineNode key={node.title} {...node} index={i} active={node.status === 'ACTIVE'} />
            ))}
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* District selector */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-5"
          >
            <p className="section-label mb-3">Run Engine On District</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {DISTRICTS.map(d => (
                <button
                  key={d.id}
                  onClick={() => setActiveDistrict(d.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                    ${activeDistrict === d.id
                      ? 'bg-aqua-500 text-white'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                >
                  {d.name}
                </button>
              ))}
            </div>

            {/* Input data */}
            <p className="text-xs text-gray-500 font-mono mb-2">// Input sensor readings</p>
            <div className="bg-black/40 rounded-xl p-4 font-mono text-xs space-y-1">
              <p><span className="text-purple-400">district</span>    = <span className="text-green-300">"{district.name}, {district.state}"</span></p>
              <p><span className="text-purple-400">rainfall_mm</span> = <span className="text-yellow-300">{district.rainfall_mm}</span></p>
              <p><span className="text-purple-400">river_level_m</span> = <span className="text-yellow-300">{district.river_level_m}</span></p>
              <p><span className="text-purple-400">soil_moisture</span> = <span className="text-yellow-300">{district.soil_moisture_pct}%</span></p>
              <p><span className="text-purple-400">groundwater_m</span> = <span className="text-yellow-300">{district.groundwater_level_m}</span></p>
              <p><span className="text-purple-400">gw_historical</span> = <span className="text-yellow-300">{district.historical_gw_avg_m}</span></p>
            </div>
          </motion.div>

          {/* Output scores */}
          <motion.div
            key={activeDistrict}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-5"
          >
            <p className="section-label mb-4">Engine Output</p>
            <div className="bg-black/40 rounded-xl p-4 font-mono text-xs space-y-1 mb-5">
              <p><span className="text-gray-500">{'// Risk scores (0–100)'}</span></p>
              <p>
                <span className="text-purple-400">flood_score</span>{'       = '}
                <span className="text-yellow-300">{scores.flood}</span>
                {'  →  '}
                <span className={riskColor(scores.floodLevel)}>{scores.floodLevel}</span>
              </p>
              <p>
                <span className="text-purple-400">drought_score</span>{'     = '}
                <span className="text-yellow-300">{scores.drought}</span>
                {'  →  '}
                <span className={riskColor(scores.droughtLevel)}>{scores.droughtLevel}</span>
              </p>
              <p>
                <span className="text-purple-400">groundwater_score</span>{' = '}
                <span className="text-yellow-300">{scores.groundwater}</span>
                {'  →  '}
                <span className={riskColor(scores.groundwaterLevel)}>{scores.groundwaterLevel}</span>
              </p>
              <p>
                <span className="text-purple-400">overall_score</span>{'     = '}
                <span className="text-yellow-300">{scores.overall}</span>
                {'  →  '}
                <span className={`font-bold ${riskColor(scores.overallLevel)}`}>{scores.overallLevel}</span>
              </p>
              <p><span className="text-purple-400">confidence</span>{'        = '}<span className="text-green-300">0.87</span></p>
              <p><span className="text-purple-400">dispatch_ready</span>{'    = '}<span className="text-green-300">true</span></p>
            </div>

            {/* Overall badge */}
            <div className={`flex items-center justify-between p-4 rounded-xl border
              ${scores.overallLevel === 'CRITICAL' ? 'border-red-500/40 bg-red-500/5' :
                scores.overallLevel === 'HIGH'     ? 'border-orange-500/40 bg-orange-500/5' :
                scores.overallLevel === 'MODERATE' ? 'border-yellow-500/40 bg-yellow-500/5' :
                'border-green-500/40 bg-green-500/5'}`}
            >
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Overall Risk — {district.name}</p>
                <p className={`font-display font-bold text-2xl ${riskColor(scores.overallLevel)}`}>
                  {scores.overallLevel}
                </p>
              </div>
              <span className={`text-5xl font-display font-bold opacity-20 ${riskColor(scores.overallLevel)}`}>
                {scores.overall}
              </span>
            </div>
          </motion.div>

          {/* Scoring formulas */}
          <div>
            <p className="section-label mb-4">Scoring Formulas</p>
            <div className="grid md:grid-cols-3 gap-4">
              <FormulaCard
                title="🌊 Flood Risk"
                formula="(rain/150)×40 + (river/8)×35 + (soil/100)×25"
                color="border-blue-500/20"
                items={[
                  'Rainfall weight: 40%',
                  'River level weight: 35%',
                  'Soil saturation: 25%',
                ]}
              />
              <FormulaCard
                title="🌵 Drought Risk"
                formula="rainDef×40 + soilDef×35 + gwDecline×25"
                color="border-yellow-500/20"
                items={[
                  'Rainfall deficit: 40%',
                  'Soil moisture deficit: 35%',
                  'Groundwater decline: 25%',
                ]}
              />
              <FormulaCard
                title="💧 Groundwater"
                formula="(depth/historical − 1) × 80 + 20"
                color="border-purple-500/20"
                items={[
                  'Current vs historical depth',
                  'Normalised 0–100 scale',
                  'Min baseline score: 10',
                ]}
              />
            </div>
          </div>

        </div>
      </div>
    </main>
  )
}