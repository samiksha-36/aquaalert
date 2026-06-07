import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Droplets, Zap, TreePine, Activity } from 'lucide-react'

const CARDS = [
  {
    icon: <Activity className="w-7 h-7 text-aqua-400" />,
    title: 'Flood Early Warning',
    desc: 'Real-time rainfall, river level and soil saturation data fused into village-level flood risk scores — delivered before disaster strikes.',
    color: 'from-aqua-500/10 to-blue-500/5',
    border: 'border-aqua-500/20',
  },
  {
    icon: <TreePine className="w-7 h-7 text-yellow-400" />,
    title: 'Drought Detection',
    desc: 'Tracks rainfall deficits, soil moisture decline and groundwater trends to flag drought risk weeks in advance for proactive response.',
    color: 'from-yellow-500/10 to-orange-500/5',
    border: 'border-yellow-500/20',
  },
  {
    icon: <Droplets className="w-7 h-7 text-purple-400" />,
    title: 'Groundwater Stress Monitoring',
    desc: 'Compares live borewell depth readings against historical averages to detect unsustainable extraction and aquifer depletion early.',
    color: 'from-purple-500/10 to-pink-500/5',
    border: 'border-purple-500/20',
  },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function Landing() {
  const navigate = useNavigate()

  return (
    <main className="min-h-screen pt-16 overflow-hidden">

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 pt-24 pb-20">

        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2
                          w-[600px] h-[600px] bg-aqua-500/8 rounded-full blur-3xl" />
        </div>

        {/* Hackathon tag */}
        <motion.div {...fadeUp(0)}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                           border border-aqua-500/30 bg-aqua-500/10 text-aqua-300
                           text-xs font-mono tracking-widest uppercase mb-8">
            <Zap className="w-3 h-3" />
            National Water Innovation Hackathon 2026
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          {...fadeUp(0.1)}
          className="font-display font-bold text-5xl md:text-7xl text-white leading-tight mb-4"
        >
          Aqua<span className="text-shimmer">Alert</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          {...fadeUp(0.2)}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-4 leading-relaxed"
        >
          AI Early Warning Engine for{' '}
          <span className="text-aqua-300 font-medium">Flood</span>,{' '}
          <span className="text-yellow-300 font-medium">Drought</span> &{' '}
          <span className="text-purple-300 font-medium">Groundwater Stress</span>
        </motion.p>

        <motion.p
          {...fadeUp(0.25)}
          className="text-sm text-gray-500 max-w-xl mb-10"
        >
          Ingesting IMD · CWC · ISRO/MOSDAC data in real-time and delivering
          plain-language alerts to gram panchayats, ASHA workers and SHG leaders
          — in Hindi, Punjabi, Rajasthani and English.
        </motion.p>

        {/* CTA buttons */}
        <motion.div {...fadeUp(0.35)} className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary text-base px-8 py-4"
          >
            Open Live Dashboard →
          </button>
          <button
            onClick={() => navigate('/demo')}
            className="btn-ghost text-base px-8 py-4"
          >
            🎬 Watch Demo
          </button>
        </motion.div>

        {/* Live indicator */}
        <motion.div {...fadeUp(0.45)} className="mt-8 flex items-center gap-2 text-xs text-gray-500">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Live data pipeline active · Last updated 2 min ago
        </motion.div>
      </section>

      {/* ── Problem strip ── */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="border-y border-white/5 bg-white/2 py-10 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label mb-3">The Problem</p>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            In 2023, India recorded{' '}
            <span className="text-red-400 font-semibold">2,000+ flood deaths</span> and{' '}
            <span className="text-orange-400 font-semibold">severe drought in 40% of districts</span>.
            {' '}Flood and drought data from IMD, CWC and ISRO exists — but never reaches
            village-level communities in time or in local languages.
            Women and marginalized communities bear the heaviest burden, yet are least
            connected to existing digital infrastructure.
          </p>
        </div>
      </motion.section>

      {/* ── Feature cards ── */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="section-label text-center mb-12"
        >
          Three-Layer Detection System
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 + i * 0.1, duration: 0.5 }}
              className={`glass-card p-6 bg-gradient-to-br ${card.color} border ${card.border}
                          hover:-translate-y-1 transition-transform duration-300 cursor-default`}
            >
              <div className="mb-4">{card.icon}</div>
              <h3 className="font-display font-semibold text-white text-lg mb-2">
                {card.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Data sources strip ── */}
      <section className="border-t border-white/5 py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="section-label text-center mb-6">Powered By Government Open Data</p>
          <div className="flex flex-wrap justify-center gap-6">
            {['IMD Rainfall API', 'CWC River Levels', 'ISRO MOSDAC Satellite', 'CGWB Groundwater'].map(src => (
              <div key={src}
                className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5
                           text-sm text-gray-400 font-mono"
              >
                {src}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-8 px-4 text-center text-gray-600 text-xs">
        AquaAlert · National Water Innovation Hackathon 2026 ·
        Saksham Kaushish, NIT Jalandhar ·
        Part of AquaAlert + NadiBot system
      </footer>

    </main>
  )
}