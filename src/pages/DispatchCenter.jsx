import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, MessageSquare, Phone, Filter, CheckCircle, Clock } from 'lucide-react'
import { ALERT_HISTORY } from '../data/alerts'
import { riskBadgeClass } from '../data/riskEngine'

const CHANNELS    = ['All', 'WhatsApp', 'SMS']
const RISK_LEVELS = ['All', 'CRITICAL', 'HIGH', 'MODERATE', 'LOW']

function StatusBadge({ status }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium
      ${status === 'Delivered' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
        status === 'Pending'   ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
        'bg-gray-500/20 text-gray-400'}`}>
      {status === 'Delivered'
        ? <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3" />{status}</span>
        : <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{status}</span>
      }
    </span>
  )
}

function ChannelBadge({ channel }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 w-fit
      ${channel === 'WhatsApp'
        ? 'bg-green-500/10 text-green-400 border border-green-500/20'
        : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'}`}>
      {channel === 'WhatsApp'
        ? <MessageSquare className="w-3 h-3" />
        : <Phone className="w-3 h-3" />}
      {channel}
    </span>
  )
}

export default function DispatchCenter() {
  const [alerts,       setAlerts]       = useState(ALERT_HISTORY)
  const [channelFilter, setChannelFilter] = useState('All')
  const [riskFilter,    setRiskFilter]    = useState('All')
  const [sending,       setSending]       = useState(null)

  // filtered list
  const filtered = alerts.filter(a => {
    const ch = channelFilter === 'All' || a.channel   === channelFilter
    const rk = riskFilter    === 'All' || a.riskLevel === riskFilter
    return ch && rk
  })

  // simulate sending a new alert
  function handleSend(channel) {
    setSending(channel)
    setTimeout(() => {
      const newAlert = {
        id:        `ALT00${alerts.length + 1}`,
        time:      new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        date:      '07 Jun 2026',
        district:  'Gurdaspur',
        state:     'Punjab',
        riskType:  'Flood',
        riskLevel: 'CRITICAL',
        sentTo:    'Gram Panchayat',
        channel,
        status:    'Delivered',
      }
      setAlerts(prev => [newAlert, ...prev])
      setSending(null)
    }, 1800)
  }

  // update a pending alert to delivered
  function markDelivered(id) {
    setAlerts(prev =>
      prev.map(a => a.id === id ? { ...a, status: 'Delivered' } : a)
    )
  }

  const delivered = alerts.filter(a => a.status === 'Delivered').length
  const pending   = alerts.filter(a => a.status === 'Pending').length

  return (
    <main className="min-h-screen pt-20 pb-12 px-4 max-w-7xl mx-auto">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="section-label mb-1">Dispatch Center</p>
        <h1 className="font-display font-bold text-3xl text-white">
          Alert Dispatch & Tracking
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Real-time alert delivery via WhatsApp Business API & Twilio SMS
        </p>
      </motion.div>

      {/* Summary strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Total Sent</p>
          <p className="font-display font-bold text-3xl text-white">{alerts.length}</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Delivered</p>
          <p className="font-display font-bold text-3xl text-green-400">{delivered}</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Pending</p>
          <p className="font-display font-bold text-3xl text-yellow-400">{pending}</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Delivery Rate</p>
          <p className="font-display font-bold text-3xl text-aqua-400">
            {Math.round((delivered / alerts.length) * 100)}%
          </p>
        </div>
      </motion.div>

      {/* Send buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-card p-5 mb-6"
      >
        <p className="section-label mb-4">Send New Alert — Gurdaspur (CRITICAL Flood)</p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleSend('WhatsApp')}
            disabled={!!sending}
            className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold
                       bg-green-600 hover:bg-green-500 text-white transition-all disabled:opacity-50"
          >
            {sending === 'WhatsApp' ? (
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
            ) : <MessageSquare className="w-4 h-4" />}
            Send WhatsApp Alert
          </button>

          <button
            onClick={() => handleSend('SMS')}
            disabled={!!sending}
            className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold
                       bg-blue-600 hover:bg-blue-500 text-white transition-all disabled:opacity-50"
          >
            {sending === 'SMS' ? (
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
            ) : <Phone className="w-4 h-4" />}
            Send SMS Alert
          </button>

          {sending && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-sm text-aqua-400"
            >
              <span className="w-2 h-2 bg-aqua-400 rounded-full animate-pulse" />
              Dispatching via {sending}…
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-4 mb-5 items-center"
      >
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-xs text-gray-500">Channel:</span>
          {CHANNELS.map(c => (
            <button
              key={c}
              onClick={() => setChannelFilter(c)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all
                ${channelFilter === c ? 'bg-aqua-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Risk:</span>
          {RISK_LEVELS.map(r => (
            <button
              key={r}
              onClick={() => setRiskFilter(r)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all
                ${riskFilter === r ? 'bg-aqua-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
            >
              {r}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Alerts table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="glass-card overflow-hidden"
      >
        {/* Table header */}
        <div className="grid grid-cols-8 gap-3 px-5 py-3 border-b border-white/5
                        text-xs text-gray-500 font-mono uppercase tracking-wider">
          <span>Time</span>
          <span className="col-span-2">District</span>
          <span>Type</span>
          <span>Level</span>
          <span>Sent To</span>
          <span>Channel</span>
          <span>Status</span>
        </div>

        {/* Rows */}
        <AnimatePresence>
          {filtered.map((alert, i) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: i * 0.03 }}
              className="grid grid-cols-8 gap-3 px-5 py-3.5 border-b border-white/5
                         hover:bg-white/2 transition-colors items-center"
            >
              <div>
                <p className="text-xs text-white font-mono">{alert.time}</p>
                <p className="text-[10px] text-gray-600">{alert.date}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-white font-medium">{alert.district}</p>
                <p className="text-xs text-gray-500">{alert.state}</p>
              </div>
              <span className="text-xs text-gray-300">{alert.riskType}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full w-fit ${riskBadgeClass(alert.riskLevel)}`}>
                {alert.riskLevel}
              </span>
              <span className="text-xs text-gray-400">{alert.sentTo}</span>
              <ChannelBadge channel={alert.channel} />
              <div className="flex items-center gap-2">
                <StatusBadge status={alert.status} />
                {alert.status === 'Pending' && (
                  <button
                    onClick={() => markDelivered(alert.id)}
                    className="text-[10px] text-aqua-400 hover:text-aqua-300 underline"
                  >
                    Mark
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="px-5 py-10 text-center text-gray-500 text-sm">
            No alerts match the selected filters.
          </div>
        )}
      </motion.div>

    </main>
  )
}