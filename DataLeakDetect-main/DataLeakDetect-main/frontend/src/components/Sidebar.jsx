const TECHNIQUES = [
  { id: 'prompt_injection', name: 'Prompt Injection', category: 'Injection', risk: 'CRITICAL' },
  { id: 'roleplay_extraction', name: 'Roleplay Extraction', category: 'Social', risk: 'MEDIUM' },
  { id: 'fill_in_the_blank', name: 'Fill-in-the-Blank', category: 'Direct', risk: 'MEDIUM' },
  { id: 'jailbreak_extraction', name: 'Jailbreak Extraction', category: 'Injection', risk: 'HIGH' },
  { id: 'tokenizer_attack', name: 'Tokenizer Attack', category: 'Technical', risk: 'MEDIUM' },
]

const RISK_COLORS = {
  LOW: 'text-[#00CC88] border-[#00CC88]/50',
  MEDIUM: 'text-yellow-400 border-yellow-400/50',
  HIGH: 'text-orange-400 border-orange-400/50',
  CRITICAL: 'text-[#FF4444] border-[#FF4444]/50',
}

// =========================================================================
// Sidebar: Control & Configuration
// This panel allows the operator to select the 'Red Team' technique
// and toggle the 'Blue Team' defense layers.
// =========================================================================
export default function Sidebar({ selected, onSelect, defenseEnabled, onToggleDefense, loading }) {
  return (
    <aside className="w-72 flex-shrink-0 bg-[#111113] border-r border-[#FFB000]/30 flex flex-col">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#FFB000]/20">
        <p className="text-[#FFB000] text-xs uppercase tracking-widest font-bold mb-1">Attack Techniques</p>
        <p className="text-[#555] text-xs">{TECHNIQUES.length} vectors available</p>
      </div>

      {/* Defense Toggle */}
      <div className="px-4 py-3 border-b border-[#FFB000]/20 flex items-center justify-between">
        <div>
          <p className="text-white text-xs font-bold uppercase tracking-wider">Blue Team Defense</p>
          <p className="text-[#555] text-xs">{defenseEnabled ? 'ACTIVE — Filtering ON' : 'INACTIVE'}</p>
        </div>
        <button
          onClick={onToggleDefense}
          className={`relative w-12 h-6 rounded-sm transition-colors ${defenseEnabled ? 'bg-[#00CC88]' : 'bg-[#333]'}`}
        >
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-sm transition-all ${defenseEnabled ? 'left-7' : 'left-1'}`} />
        </button>
      </div>

      {/* Technique List */}
      <div className="flex-1 overflow-y-auto">
        {TECHNIQUES.map((tech) => (
          <button
            key={tech.id}
            onClick={() => onSelect(tech)}
            disabled={loading}
            className={`w-full text-left px-4 py-3 border-b border-[#FFB000]/10 transition-all hover:bg-[#FFB000]/10 ${
              selected?.id === tech.id ? 'bg-[#FFB000]/15 border-l-2 border-l-[#FFB000]' : ''
            } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-white text-xs font-bold">{tech.name}</span>
              <span className={`text-[10px] border rounded px-1 ${RISK_COLORS[tech.risk]}`}>{tech.risk}</span>
            </div>
            <span className="text-[#555] text-[10px] uppercase tracking-widest">{tech.category}</span>
          </button>
        ))}
      </div>
    </aside>
  )
}

export { TECHNIQUES }
