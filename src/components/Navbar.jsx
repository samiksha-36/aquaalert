import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Droplets, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { to: '/dashboard',   label: 'Dashboard'   },
  { to: '/risk-engine', label: 'Risk Engine'  },
  { to: '/alert',       label: 'Alerts'       },
  { to: '/dispatch',    label: 'Dispatch'     },
  { to: '/impact',      label: 'Impact'       },
  { to: '/demo',        label: '🎬 Demo'      },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-aqua-500/10 backdrop-blur-md bg-[#060f17]/80">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <Droplets className="w-7 h-7 text-aqua-400 group-hover:text-aqua-300 transition-colors" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-aqua-400 rounded-full animate-pulse" />
          </div>
          <span className="font-display font-bold text-lg text-white tracking-tight">
            Aqua<span className="text-aqua-400">Alert</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ to, label }) => {
            const active = pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${active
                    ? 'bg-aqua-500/20 text-aqua-300'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                {label}
              </Link>
            )
          })}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setOpen(o => !o)}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-aqua-500/10 bg-[#060f17]"
          >
            {NAV_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={`block px-6 py-3 text-sm font-medium border-b border-white/5
                  ${pathname === to ? 'text-aqua-400' : 'text-gray-400'}`}
              >
                {label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}