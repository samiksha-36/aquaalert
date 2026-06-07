import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
})

// ── data ──
const PANCHAYAT_DATA = [
  { month: 'M1', panchayats: 8  },
  { month: 'M2', panchayats: 15 },
  { month: 'M3', panchayats: 24 },
  { month: 'M4', panchayats: 35 },
  { month: 'M5', panchayats: 43 },
  { month: 'M6', panchayats: 50 },
]

const REPORTER_DATA = [
  { month: 'M1', reporters: 60  },
  { month: 'M2', reporters: 140 },
  { month: 'M3', reporters: 260 },
  { month: 'M4', reporters: 360 },
  { month: 'M5', reporters: 430 },
  { month: 'M6', reporters: 500 },
]

const GENDER_DATA = [
  { name: 'Women Reporters', value: 60 },
  { name: 'Men Reporters',   value: 40 },
]

const ALERT_TIME_DATA = [
  { phase: 'Phase 1', hours: 3.2 },
  { phase: 'Phase 2', hours: 2.5 },
  { phase: 'Phase 3', hours: 1.8 },
  { phase: 'Phase 4', hours: 1.4 },
  { phase: 'Phase 5', hours: 1.1 },
  { phase: 'Phase 6', hours: 0.8 },
]

const PIE_COLORS = ['#3fb4ce', '#1e4056']

// ── custom tooltip ──
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#0d1f2d] border border-aqua-500/20 rounded-xl px-4 py-2 text-xs">
      <p className="text-gray-400 mb-1">{label}</p>
      <p className="text-aqua-300 font-semibold">{payload[0].value} {payload[0].name}</p>
    </div>
  )
}

// ── metric card ──
function MetricCard({ label, value6, value12, unit, icon, delay }) {
  return (
    <motion.div {...fadeUp(delay)} className="glass-card p-5">
      <p className="text-2xl mb-2">{icon}</p>
      <p className="section-label mb-3">{label}</p>
      <div className="flex gap-4">
        <div className="flex-1 bg-aqua-500/10 rounded-xl p-3 text-center">
          <p className="text-xs text-gray-500 mb-1">6 Months</p>
          <p className="font-display font-bold text-2xl text-aqua-300">
            {value6}<span className="text-sm text-gray-400 ml-1">{unit}</span>
          </p>
        </div>
        <div className="flex-1 bg-aqua-500/20 rounded-xl p-3 text-center">
          <p className="text-xs text-gray-500 mb-1">12 Months</p>
          <p className="font-display font-bold text-2xl text-white">
            {value12}<span className="text-sm text-gray-400 ml-1">{unit}</span>
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Impact() {
  return (
    <main className="min-h-screen pt-20 pb-12 px-4 max-w-7xl mx-auto">

      {/* Header */}
      <motion.div {...fadeUp(0)} className="mb-8">
        <p className="section-label mb-1">Expected Impact</p>
        <h1 className="font-display font-bold text-3xl text-white">
          Pilot Impact Projections
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          5 districts · Punjab & Rajasthan · 6–12 month pilot targets
        </p>
      </motion.div>

      {/* Metric cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <MetricCard
          icon="🏘️"
          label="Panchayats Receiving Alerts"
          value6={50} value12={200} unit=""
          delay={0.1}
        />
        <MetricCard
          icon="👥"
          label="Active Community Reporters"
          value6={500} value12={2000} unit=""
          delay={0.15}
        />
        <MetricCard
          icon="⚡"
          label="Alert-to-Action Time"
          value6="< 2" value12="< 1" unit="hrs"
          delay={0.2}
        />
        <MetricCard
          icon="👩"
          label="Women Reporter Share"
          value6={60} value12={60} unit="%"
          delay={0.25}
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">

        {/* Panchayat growth */}
        <motion.div {...fadeUp(0.3)} className="glass-card p-5">
          <p className="section-label mb-1">Panchayat Coverage Growth</p>
          <p className="text-xs text-gray-500 mb-4">Monthly onboarding over 6-month pilot</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={PANCHAYAT_DATA} barSize={28}>
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(30,150,181,0.05)' }} />
              <Bar dataKey="panchayats" name="Panchayats" fill="#1e96b5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Reporter growth */}
        <motion.div {...fadeUp(0.35)} className="glass-card p-5">
          <p className="section-label mb-1">Community Reporter Growth</p>
          <p className="text-xs text-gray-500 mb-4">Active NadiBot reporters onboarded</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={REPORTER_DATA} barSize={28}>
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(30,150,181,0.05)' }} />
              <Bar dataKey="reporters" name="Reporters" fill="#3fb4ce" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Charts row 2 */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">

        {/* Alert response time */}
        <motion.div {...fadeUp(0.4)} className="glass-card p-5">
          <p className="section-label mb-1">Alert-to-Action Time Reduction</p>
          <p className="text-xs text-gray-500 mb-4">Hours from alert generation to community action</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={ALERT_TIME_DATA} barSize={28}>
              <XAxis dataKey="phase" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(30,150,181,0.05)' }} />
              <Bar dataKey="hours" name="Hours" fill="#f97316" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Gender pie */}
        <motion.div {...fadeUp(0.45)} className="glass-card p-5">
          <p className="section-label mb-1">Women's Participation</p>
          <p className="text-xs text-gray-500 mb-4">Target: 60% women community reporters</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={GENDER_DATA}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {GENDER_DATA.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val) => [`${val}%`]}
                contentStyle={{ background: '#0d1f2d', border: '1px solid rgba(30,150,181,0.2)', borderRadius: 12 }}
                labelStyle={{ color: '#9ca3af' }}
                itemStyle={{ color: '#7dd0e3' }}
              />
              <Legend
                formatter={(val) => <span style={{ color: '#9ca3af', fontSize: 12 }}>{val}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* Centre label */}
          <div className="text-center -mt-4">
            <p className="font-display font-bold text-3xl text-aqua-300">60%</p>
            <p className="text-xs text-gray-500">Women-led</p>
          </div>
        </motion.div>
      </div>

      {/* Focus areas */}
      <motion.div {...fadeUp(0.5)} className="glass-card p-6">
        <p className="section-label mb-4">IWMI Focus Areas Addressed</p>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { icon: '🤖', title: 'AI for Disaster Preparedness',    desc: 'LangGraph pipeline for real-time flood & drought risk scoring' },
            { icon: '📊', title: 'Data-Driven Water Solutions',      desc: 'IMD, CWC, ISRO MOSDAC and CGWB data fused into actionable insights' },
            { icon: '🏛️', title: 'Inclusive Water Governance',       desc: 'Alerts routed to gram panchayats, ASHA workers and SHG leaders' },
            { icon: '👩‍🌾', title: 'Community-Led Innovation',        desc: 'Women SHG leaders as primary alert receivers and water reporters' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 + i * 0.08 }}
              className="bg-aqua-500/5 border border-aqua-500/15 rounded-xl p-4"
            >
              <p className="text-2xl mb-2">{item.icon}</p>
              <p className="font-display font-semibold text-white text-sm mb-1">{item.title}</p>
              <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

    </main>
  )
}