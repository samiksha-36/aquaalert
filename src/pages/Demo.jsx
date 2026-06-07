import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, CheckCircle, Loader, AlertTriangle, MessageSquare, Phone } from 'lucide-react'

const DEMO_STEPS = [
  {
    id: 1,
    icon: '🌧️',
    title: 'Heavy Rainfall Detected',
    subtitle: 'IMD API · Gurdaspur, Punjab',
    detail: 'IMD rainfall sensor reports 124mm in 6 hours — 2.3x above seasonal average. CWC river level API shows Beas river at 6.8m, approaching danger mark of 7.5m.',
    color: 'border-blue-500/40 bg-blue-500/5',
    iconColor: 'bg-blue-500/20',
  },
  {
    id: 2,
    icon: '🌊',
    title: 'River Level Rising Fast',
    subtitle: 'CWC WRIS · Beas River',
    detail: 'River level rising at 0.4m/hour. Soil moisture at 91% — fully saturated. ISRO MOSDAC satellite confirms standing water in low-lying areas of 3 villages.',
    color: 'border-aqua-500/40 bg-aqua-500/5',
    iconColor: 'bg-aqua-500/20',
  },
  {
    id: 3,
    icon: '🚨',
    title: 'Risk Score → CRITICAL',
    subtitle: 'AquaAlert Engine · Score: 89/100',
    detail: 'Flood Score: 89 (CRITICAL) · Drought Score: 12 (LOW) · Overall: CRITICAL. Confidence: 94%. Alert dispatch threshold exceeded. Routing to all receivers.',
    color: 'border-red-500/40 bg-red-500/5',
    iconColor: 'bg-red-500/20',
  },
  {
    id: 4,
    icon: '🗣️',
    title: 'Hindi Alert Generated',
    subtitle: 'Gemini 2.5 Flash · Multilingual',
    detail: '⚠️ AquaAlert: गुरदासपुर में बाढ़ का गंभीर खतरा। भारी बारिश और नदी का जलस्तर बढ़ रहा है। पंचायत टीम निकासी सहायता तैयार रखें। — Alert also generated in English and Punjabi.',
    color: 'border-yellow-500/40 bg-yellow-500/5',
    iconColor: 'bg-yellow-500/20',
  },
  {
    id: 5,
    icon: '📲',
    title: 'WhatsApp & SMS Dispatched',
    subtitle: 'WhatsApp Business API + Twilio',
    detail: 'WhatsApp alert sent to: Gram Panchayat Gurdaspur, SHG Leader (Women\'s Group), ASHA Worker Cluster 4. SMS fallback sent to 3 feature phone numbers. Total: 6 receivers notified.',
    color: 'border-green-500/40 bg-green-500/5',
    iconColor: 'bg-green-500/20',
  },
  {
    id: 6,
    icon: '✅',
    title: 'All Alerts Delivered',
    subtitle: 'Delivery confirmed · 1 hr 47 min',
    detail: 'All 6 alerts delivered successfully. Panchayat leader acknowledged via NadiBot. Evacuation of 2 low-lying villages initiated. Alert-to-action time: 1 hour 47 minutes.',
    color: 'border-green-500/40 bg-green-500/5',
    iconColor: 'bg-green-500/20',
  },
]

function StepCard({ step, state }) {
  // state: 'pending' | 'active' | 'done'
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`glass-card p-4 border transition-all duration-500
        ${state === 'done'   ? step.color : ''}
        ${state === 'active' ? step.color + ' shadow-lg' : ''}
        ${state === 'pending' ? 'opacity-40' : ''}`}
    >
      <div className="flex items-start gap-4">

        {/* icon / status */}
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-lg
          ${state === 'active' ? step.iconColor + ' node-active' : 'bg-white/5'}`}>
          {state === 'done'
            ? <CheckCircle className="w-5 h-5 text-green-400" />
            : state === 'active'
            ? <span>{step.icon}</span>
            : <span className="text-gray-600">{step.id}</span>
          }
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <p className="font-display font-semibold text-white text-sm">{step.title}</p>
            {state === 'active' && (
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="text-xs text-aqua-400 font-mono"
              >
                PROCESSING…
              </motion.span>
            )}
            {state === 'done' && (
              <span className="text-xs text-green-400 font-mono">DONE</span>
            )}
          </div>
          <p className="text-xs text-gray-500 mb-2">{step.subtitle}</p>
          {state !== 'pending' && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-gray-300 leading-relaxed"
            >
              {step.detail}
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Demo() {
  const [running,     setRunning]     = useState(false)
  const [activeStep,  setActiveStep]  = useState(0)   // 0 = not started
  const [doneSteps,   setDoneSteps]   = useState([])
  const [finished,    setFinished]    = useState(false)

  function startDemo() {
    setRunning(true)
    setActiveStep(1)
    setDoneSteps([])
    setFinished(false)

    DEMO_STEPS.forEach((step, i) => {
      // each step takes 2.2 seconds
      setTimeout(() => {
        setActiveStep(step.id)
        setDoneSteps(prev => {
          const d = [...prev]
          if (i > 0) d.push(DEMO_STEPS[i - 1].id)
          return d
        })
        // after last step
        if (i === DEMO_STEPS.length - 1) {
          setTimeout(() => {
            setDoneSteps(DEMO_STEPS.map(s => s.id))
            setActiveStep(0)
            setRunning(false)
            setFinished(true)
          }, 2200)
        }
      }, i * 2200)
    })
  }

  function reset() {
    setRunning(false)
    setActiveStep(0)
    setDoneSteps([])
    setFinished(false)
  }

  function getState(stepId) {
    if (doneSteps.includes(stepId)) return 'done'
    if (activeStep === stepId)      return 'active'
    return 'pending'
  }

  return (
    <main className="min-h-screen pt-20 pb-12 px-4 max-w-5xl mx-auto">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <p className="section-label mb-1">Live Demo</p>
        <h1 className="font-display font-bold text-3xl text-white mb-2">
          AquaAlert End-to-End Demo
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          Watch AquaAlert detect a flood crisis in Gurdaspur, Punjab —
          generate a Hindi alert and dispatch it to Panchayat + SHG leaders in real time.
        </p>
      </motion.div>

      {/* Start button */}
      <div className="flex justify-center gap-4 mb-10">
        {!running && !finished && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={startDemo}
            className="btn-primary text-base px-10 py-4 flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            Start Demo
          </motion.button>
        )}

        {running && (
          <div className="flex items-center gap-3 text-aqua-400">
            <Loader className="w-5 h-5 animate-spin" />
            <span className="font-medium">
              Step {activeStep} of {DEMO_STEPS.length} running…
            </span>
          </div>
        )}

        {finished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-2 text-green-400 font-semibold">
              <CheckCircle className="w-5 h-5" />
              Demo Complete · Alert-to-Action: 1 hr 47 min
            </div>
            <button onClick={reset} className="btn-ghost">
              ↺ Run Again
            </button>
          </motion.div>
        )}
      </div>

      {/* Progress bar */}
      {(running || finished) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8"
        >
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Pipeline Progress</span>
            <span>{doneSteps.length}/{DEMO_STEPS.length} steps complete</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-aqua-500 rounded-full"
              animate={{ width: `${(doneSteps.length / DEMO_STEPS.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>
      )}

      {/* Steps */}
      <div className="flex flex-col gap-4">
        {DEMO_STEPS.map(step => (
          <StepCard
            key={step.id}
            step={step}
            state={getState(step.id)}
          />
        ))}
      </div>

      {/* Final result panel */}
      <AnimatePresence>
        {finished && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 glass-card p-6 border border-green-500/30 bg-green-500/5"
          >
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <p className="font-display font-semibold text-white">Mission Complete</p>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mb-5">
              <div className="bg-black/20 rounded-xl p-4 text-center">
                <p className="text-2xl font-display font-bold text-green-400">6</p>
                <p className="text-xs text-gray-400 mt-1">Receivers Notified</p>
              </div>
              <div className="bg-black/20 rounded-xl p-4 text-center">
                <p className="text-2xl font-display font-bold text-aqua-400">1h 47m</p>
                <p className="text-xs text-gray-400 mt-1">Alert-to-Action Time</p>
              </div>
              <div className="bg-black/20 rounded-xl p-4 text-center">
                <p className="text-2xl font-display font-bold text-yellow-400">100%</p>
                <p className="text-xs text-gray-400 mt-1">Delivery Rate</p>
              </div>
            </div>

            {/* WhatsApp preview */}
            <p className="section-label mb-3">Sample Alert Delivered</p>
            <div className="bg-[#0a1a0f] rounded-xl p-4 border border-green-900/40">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-full bg-aqua-500/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-aqua-400">AA</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-green-300">AquaAlert</p>
                  <p className="text-[10px] text-green-700">Delivered ✓✓</p>
                </div>
              </div>
              <div className="bg-[#1a3a1f] rounded-xl rounded-tl-none p-3 max-w-sm">
                <p className="text-xs text-green-100 leading-relaxed">
                  ⚠️ AquaAlert: गुरदासपुर में बाढ़ का गंभीर खतरा। भारी बारिश और नदी का जलस्तर बढ़ रहा है।
                  पंचायत टीम निकासी सहायता तैयार रखें, नीचे इलाकों की सड़कों से बचें और SHG/ASHA स्वयंसेवकों को सूचित करें।
                </p>
                <p className="text-[10px] text-green-700 text-right mt-2">06:14 AM ✓✓</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  )
}