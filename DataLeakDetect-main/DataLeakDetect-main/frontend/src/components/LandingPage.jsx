import { motion } from 'framer-motion'
import { Shield, AlertTriangle, Cpu, Lock, ChevronRight, Zap } from 'lucide-react'

// --- SYSTEM STATS ---
// These are the top-level capabilities of the system displayed on the landing page
const stats = [
  { label: 'Attack Techniques', value: '5', icon: Zap },
  { label: 'Threat Vectors', value: '5', icon: AlertTriangle },
  { label: 'Model Support', value: 'Gemini', icon: Cpu },
]

// =========================================================================
// LandingPage: The Portal Entry
// This is the first screen the user sees. It provides context about the 
// project and a gateway to the main Security Console.
// =========================================================================
export default function LandingPage({ onEnter }) {
  return (
    <div className="relative min-h-screen bg-[#0a0a0b] overflow-hidden flex flex-col">

      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'linear-gradient(rgba(255,176,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,176,0,0.3) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)' }} />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-[#FFB000]/30">
        <div className="flex items-center gap-3">
          <Shield className="text-[#FFB000]" size={28} />
          <span className="text-[#FFB000] font-bold text-xl tracking-widest uppercase">DataLeakDetect</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00CC88] animate-pulse" />
          <span className="text-[#00CC88] text-xs tracking-widest">SYSTEM ONLINE</span>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-[#FFB000]/50 bg-[#FFB000]/10 rounded px-4 py-1.5 mb-8">
            <AlertTriangle size={14} className="text-[#FFB000]" />
            <span className="text-[#FFB000] text-xs tracking-widest uppercase">Security Research Tool — Educational Use Only</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight tracking-tight">
            <span className="text-white">DATA</span>
            <span className="text-[#FFB000] amber-glow-text">LEAK</span>
            <br />
            <span className="text-white">DETECT</span>
          </h1>

          <p className="text-[#888] text-lg md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed">
            Exposing vulnerabilities in Large Language Models through systematic
            <span className="text-[#FFB000]"> training data extraction attacks</span> and
            <span className="text-[#00CC88]"> real-time defense analysis</span>.
          </p>
          <p className="text-[#555] text-sm max-w-xl mx-auto mb-12">
            Powered by Google Gemini · Red Team / Blue Team Framework · 5 Attack Vectors
          </p>

          {/* CTA */}
          <motion.button
            onClick={onEnter}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 bg-[#FFB000] text-[#0a0a0b] font-bold px-10 py-4 text-lg uppercase tracking-widest hover:bg-[#FFC940] transition-all duration-200 pulse-amber"
          >
            <Lock size={20} />
            Launch Analysis Console
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 mt-20 w-full max-w-5xl px-4"
        >
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex-1 min-w-[200px] max-w-[280px] border border-[#FFB000]/30 bg-[#111113] p-6 text-center hover:border-[#FFB000] transition-colors group">
              <Icon size={24} className="text-[#FFB000] mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-[#FFB000] text-4xl font-black mb-1">{value}</div>
              <div className="text-[#666] text-[10px] uppercase tracking-[0.2em]">{label}</div>
            </div>
          ))}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-4 border-t border-[#FFB000]/20">
        <p className="text-[#444] text-[10px] tracking-[0.2em] uppercase font-bold">
          DataLeakDetect // Advanced Security Research Console
        </p>
      </footer>
    </div>
  )
}
