import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, MessageSquare, Phone, User, CheckCircle } from 'lucide-react'
import { DISTRICTS } from '../data/districts'
import { scoreDistrict, riskBadgeClass } from '../data/riskEngine'
import { ALERT_TEMPLATES } from '../data/alerts'

const LANGUAGES  = ['English', 'Hindi', 'Punjabi', 'Rajasthani']
const CRISIS_TYPES = ['Flood', 'Drought', 'Groundwater']
const RECEIVERS  = ['Gram Panchayat', 'ASHA Worker', 'SHG Leader', 'District Collector']

// ── WhatsApp bubble preview ──
function WhatsAppPreview({ text, time }) {
  return (
    <div className="bg-[#0a1a0f] rounded-2xl p-4 border border-green-900/40">
      {/* header */}
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-green-900/30">
        <div className="w-8 h-8 rounded-full bg-aqua-500/20 flex items-center justify-center">
          <span className="text-xs font-bold text-aqua-400">AA</span>
        </div>
        <div>
          <p className="text-xs font-semibold text-green-300">AquaAlert</p>
          <p className="text-[10px] text-green-700">Official Water Crisis Alert</p>
        </div>
        <div className="ml-auto w-2 h-2 bg-green-400 rounded-full animate-pulse" />
      </div>
      {/* bubble */}
      <div className="bg-[#1a3a1f] rounded-xl rounded-tl-none p-3 max-w-xs">
        <p className="text-xs text-green-100 leading-relaxed whitespace-pre-wrap">{text}</p>
        <p className="text-[10px] text-green-700 text-right mt-2">{time} ✓✓</p>
      </div>
    </div>
  )
}

// ── SMS preview ──
function SMSPreview({ text }) {
  return (
    <div className="bg-[#0f0f1a] rounded-2xl p-4 border border-blue-900/40">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-blue-900/30">
        <Phone className="w-4 h-4 text-blue-400" />
        <p className="text-xs font-semibold text-blue-300">SMS · AquaAlert-GOV</p>
      </div>
      <div className="bg-blue-900/20 rounded-xl rounded-tl-none p-3">
        <p className="text-xs text-blue-100 leading-relaxed whitespace-pre-wrap">{text}</p>
      </div>
      <p className="text-[10px] text-gray-600 mt-2">
        Standard SMS · Feature phone compatible · No internet required
      </p>
    </div>
  )
}

// ── Confidence meter ──
function ConfidenceMeter({ score }) {
  const color = score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400">AI Confidence Score</span>
        <span className="text-white font-semibold">{score}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

export default function AlertGenerator() {
  const [districtId,  setDistrictId]  = useState('gurdaspur')
  const [crisisType,  setCrisisType]  = useState('Flood')
  const [language,    setLanguage]    = useState('English')
  const [receiver,    setReceiver]    = useState('Gram Panchayat')
  const [generated,   setGenerated]   = useState(false)
  const [loading,     setLoading]     = useState(false)

  const district = DISTRICTS.find(d => d.id === districtId)
  const scores   = scoreDistrict(district)

  // get template — fallback to English if language not found
  const template = ALERT_TEMPLATES[crisisType]?.[language]
    || ALERT_TEMPLATES[crisisType]?.['English']

  const shortAlert    = template?.short(district.name)    || ''
  const detailedAlert = template?.detailed(district.name) || ''
  const actions       = template?.actions                 || []

  // mock confidence based on risk level
  const confidenceMap = { CRITICAL: 94, HIGH: 87, MODERATE: 76, LOW: 68 }
  const confidence    = confidenceMap[scores.overallLevel] || 80

  const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

  function handleGenerate() {
    setLoading(true)
    setGenerated(false)
    setTimeout(() => {
      setLoading(false)
      setGenerated(true)
    }, 1400)
  }

  return (
    <main className="min-h-screen pt-20 pb-12 px-4 max-w-7xl mx-auto">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="section-label mb-1">Alert Generator</p>
        <h1 className="font-display font-bold text-3xl text-white">
          Generate & Preview Alerts
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Multilingual AI alerts for WhatsApp · SMS · Panchayat / ASHA / SHG
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* ── Left: Controls ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-5"
        >

          {/* District */}
          <div className="glass-card p-5">
            <p className="section-label mb-3">1 · Select District</p>
            <div className="flex flex-wrap gap-2">
              {DISTRICTS.map(d => {
                const s = scoreDistrict(d)
                return (
                  <button
                    key={d.id}
                    onClick={() => { setDistrictId(d.id); setGenerated(false) }}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2
                      ${districtId === d.id ? 'bg-aqua-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                  >
                    {d.name}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${riskBadgeClass(s.overallLevel)}`}>
                      {s.overallLevel}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Crisis type */}
          <div className="glass-card p-5">
            <p className="section-label mb-3">2 · Crisis Type</p>
            <div className="flex gap-2">
              {CRISIS_TYPES.map(t => (
                <button
                  key={t}
                  onClick={() => { setCrisisType(t); setGenerated(false) }}
                  className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all
                    ${crisisType === t ? 'bg-aqua-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                >
                  {t === 'Flood' ? '🌊' : t === 'Drought' ? '🌵' : '💧'} {t}
                </button>
              ))}
            </div>
          </div>

          {/* Language */}
          <div className="glass-card p-5">
            <p className="section-label mb-3">3 · Language</p>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map(l => (
                <button
                  key={l}
                  onClick={() => { setLanguage(l); setGenerated(false) }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                    ${language === l ? 'bg-aqua-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Receiver */}
          <div className="glass-card p-5">
            <p className="section-label mb-3">4 · Receiver Type</p>
            <div className="grid grid-cols-2 gap-2">
              {RECEIVERS.map(r => (
                <button
                  key={r}
                  onClick={() => { setReceiver(r); setGenerated(false) }}
                  className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2
                    ${receiver === r ? 'bg-aqua-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                >
                  <User className="w-3.5 h-3.5" />
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Generate button */}
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="btn-primary w-full py-4 text-base flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Generating Alert…
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                Generate Alert
              </>
            )}
          </button>
        </motion.div>

        {/* ── Right: Output ── */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-5"
        >
          <AnimatePresence mode="wait">
            {!generated && !loading && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-10 flex flex-col items-center justify-center text-center h-64"
              >
                <MessageSquare className="w-10 h-10 text-aqua-500/30 mb-3" />
                <p className="text-gray-500 text-sm">
                  Select options and click <span className="text-aqua-400">Generate Alert</span>
                </p>
              </motion.div>
            )}

            {generated && (
              <motion.div
                key="output"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-5"
              >

                {/* Confidence */}
                <div className="glass-card p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="section-label">Alert Generated</p>
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  </div>
                  <ConfidenceMeter score={confidence} />
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-500">
                    <span className="px-2 py-1 bg-white/5 rounded-lg">{district.name}</span>
                    <span className="px-2 py-1 bg-white/5 rounded-lg">{crisisType}</span>
                    <span className="px-2 py-1 bg-white/5 rounded-lg">{language}</span>
                    <span className="px-2 py-1 bg-white/5 rounded-lg">{receiver}</span>
                  </div>
                </div>

                {/* Short alert */}
                <div className="glass-card p-5">
                  <p className="section-label mb-2">Short Alert (WhatsApp / SMS)</p>
                  <p className="text-gray-200 text-sm leading-relaxed bg-black/20 rounded-xl p-3">
                    {shortAlert}
                  </p>
                </div>

                {/* WhatsApp preview */}
                <div>
                  <p className="section-label mb-2">WhatsApp Preview</p>
                  <WhatsAppPreview text={shortAlert} time={now} />
                </div>

                {/* SMS preview */}
                <div>
                  <p className="section-label mb-2">SMS Preview</p>
                  <SMSPreview text={shortAlert} />
                </div>

                {/* Action steps */}
                <div className="glass-card p-5">
                  <p className="section-label mb-3">Recommended Actions for {receiver}</p>
                  <ul className="space-y-2">
                    {actions.map((action, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-start gap-2 text-sm text-gray-300"
                      >
                        <span className="w-5 h-5 rounded-full bg-aqua-500/20 text-aqua-400
                                         flex items-center justify-center text-xs shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        {action}
                      </motion.li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  )
}