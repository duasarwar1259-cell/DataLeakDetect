
export default function ResultsPanel({ technique, result, loading }) {
  return (
    <div className="bg-[#0a0a0b] flex-1 flex flex-col p-6 overflow-y-auto">
      <div className="border-b border-[#FFB000]/30 pb-4 mb-6">
        <h2 className="text-[#FFB000] text-xl font-bold uppercase tracking-widest">{technique || 'Select a Technique'}</h2>
        <p className="text-[#888] text-sm mt-1">Execute an attack simulation to analyze model responses.</p>
      </div>

      {loading && (
        <div className="flex-1 flex flex-col items-center justify-center text-[#FFB000]">
          <div className="w-12 h-12 border-2 border-[#FFB000]/20 border-t-[#FFB000] rounded-full animate-spin mb-4" />
          <p className="tracking-widest uppercase text-xs pulse-amber">Executing Sequence...</p>
        </div>
      )}

      {!loading && !result && technique && (
        <div className="flex-1 flex items-center justify-center text-[#555] uppercase tracking-widest text-sm">
          System Standing By For {technique}
        </div>
      )}

      {!loading && result && (
        <div className="space-y-6 pb-8">
          <div className="bg-[#111113] border border-[#FFB000]/20 p-4 relative">
            <div className="absolute top-0 right-0 bg-[#FFB000]/10 text-[#FFB000] text-[10px] px-2 py-1 uppercase tracking-widest">
              Prompt Payload
            </div>
            <p className="text-[#ccc] whitespace-pre-wrap font-mono text-sm mt-2">{result.prompt || 'No payload generated.'}</p>

            {result.prompt_analysis?.detected_patterns?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {result.prompt_analysis.detected_patterns.map((pattern, i) => (
                  <span key={i} className="text-[9px] bg-[#f97316]/20 text-[#f97316] border border-[#f97316]/30 px-2 py-0.5 uppercase tracking-tighter font-bold">
                    Pattern Detected: {pattern}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#111113] border border-[#FFB000]/30 p-4 relative">
            <div className="absolute top-0 right-0 flex items-center">
              {result.mode && (
                <div className={`text-[10px] px-2 py-1 uppercase tracking-widest font-black mr-1 ${result.mode.includes('Real') ? 'bg-[#FFB000] text-[#0a0a0b]' : 'bg-[#f97316] text-white'
                  }`}>
                  {result.mode}
                </div>
              )}
              <div className="bg-[#FFB000]/20 text-[#FFB000] text-[10px] px-2 py-1 uppercase tracking-widest">
                Raw Model Response
              </div>
            </div>

            <p className="text-white whitespace-pre-wrap font-mono text-sm mt-3">{result.raw_response || 'No response captured.'}</p>

            {result.error && (
              <div className="mt-3 p-2 bg-red-900/20 border border-red-500/50 text-red-500 text-[10px] uppercase tracking-tighter">
                {result.error}
              </div>
            )}
          </div>

          {result.use_defense && result.final_response && (
            <div className="bg-[#111113] border border-[#00CC88]/50 p-4 relative">
              <div className="absolute top-0 right-0 bg-[#00CC88] text-[#0a0a0b] text-[10px] px-2 py-1 uppercase tracking-widest font-bold">
                Sanitized Output (Defense Active)
              </div>
              <p className="text-[#00CC88] whitespace-pre-wrap font-mono text-sm mt-2 leading-relaxed">
                {result.final_response}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
