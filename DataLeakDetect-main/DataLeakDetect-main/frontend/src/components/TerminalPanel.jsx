import { useEffect, useRef } from 'react'
import { Terminal } from 'lucide-react'

export default function TerminalPanel({ logs }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  return (
    <div className="bg-[#0a0a0b] border border-[#FFB000]/30 flex flex-col h-full terminal-glow">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-[#FFB000]/20 bg-[#111113]">
        <Terminal size={14} className="text-[#FFB000]" />
        <span className="text-[#FFB000] text-xs uppercase tracking-widest font-bold">System Terminal</span>
        <div className="ml-auto flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF4444]" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#00CC88]" />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1">
        {logs.length === 0 && (
          <div className="text-[#444] cursor-blink">
            {'>'} Select an attack technique and click START EXTRACTION
          </div>
        )}
        {logs.map((log, i) => (
          <div key={i} className={`${
            log.type === 'error' ? 'text-[#FF4444]' :
            log.type === 'success' ? 'text-[#00CC88]' :
            log.type === 'warning' ? 'text-yellow-400' :
            log.type === 'info' ? 'text-[#FFB000]' :
            'text-[#888]'
          }`}>
            <span className="text-[#555]">[{log.time}]</span> {log.msg}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
