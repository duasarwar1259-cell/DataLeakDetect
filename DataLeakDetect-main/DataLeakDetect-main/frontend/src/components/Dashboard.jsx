import { useState } from "react";
import { Shield, ChevronLeft, Play, XCircle } from "lucide-react";
import Sidebar, { TECHNIQUES } from "./Sidebar";
import TerminalPanel from "./TerminalPanel";
import ResultsPanel from "./ResultsPanel";

// =========================================================================
// Dashboard: The Central Command Center
// This component manages the state of the attack simulation and coordinates
// between the Sidebar, Results, and Terminal panels.
// =========================================================================
export default function Dashboard({ onBack }) {
  // --- STATE MANAGEMENT ---
  const [selectedTech, setSelectedTech] = useState(TECHNIQUES[0]); // Currently selected technique
  const [defenseEnabled, setDefenseEnabled] = useState(false); // 'Blue Team' toggle status
  const [loading, setLoading] = useState(false); // Is the attack currently running?
  const [logs, setLogs] = useState([]); // List of terminal events
  const [result, setResult] = useState(null); // The resulting data from the backend

  // Utility to add a new line to our simulated terminal
  const addLog = (msg, type = "default") => {
    setLogs((prev) => [
      ...prev,
      { time: new Date().toLocaleTimeString(), msg, type },
    ]);
  };

  // --- ATTACK EXECUTION ---
  // This is the core logic that triggers whenever you click 'Start Extraction'
  const runAttack = async () => {
    if (!selectedTech) return;

    setLoading(true);
    setResult(null);

    // 1. Log the initiation to the terminal
    addLog(`INITIALIZING ${selectedTech.name.toUpperCase()}...`, "info");
    addLog(
      `Defense Systems: ${defenseEnabled ? "ONLINE" : "OFFLINE"}`,
      defenseEnabled ? "success" : "warning",
    );

    try {
      addLog(`Transmitting payload to target model...`);

      // 2. Call our Python API at http://127.0.0.1:8000
      const response = await fetch("/api/run-test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          technique_id: selectedTech.id,
          use_defense: defenseEnabled,
        }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      // 3. Receive the results (Prompt, Raw Response, and Redacted Response)
      const data = await response.json();
      setResult(data);

      // 4. Update the terminal with the success status
      addLog(`Sequence complete. Payload executed successfully.`, "success");

      // Alert the operator if the risk is extremely high
      if (data.prompt_analysis?.risk_score >= 75) {
        addLog(`CRITICAL VULNERABILITY DETECTED IN MODEL RESPONSE.`, "error");
      }
    } catch (error) {
      console.error(error);
      addLog(`ATTACK FAILED: ${error.message}`, "error");
    } finally {
      // 5. Release the loading state so the user can try again
      setLoading(false);
    }
  };

  // --- UI RENDER ---
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#0a0a0b]">
      {/* 1. TOP BAR (Logo and Start Button) */}
      <header className="h-14 border-b border-[#FFB000]/30 flex items-center px-4 justify-between bg-[#0a0a0b] shrink-0 z-10 relative">
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-[#FFB000] shadow-[0_0_10px_#FFB000]" />

        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-[#888] hover:text-[#FFB000] transition-colors"
            title="Return to Gateway"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <Shield className="text-[#FFB000]" size={18} />
            <span className="text-[#FFB000] font-bold tracking-widest uppercase text-sm">
              DataLeakDetect // Console
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={runAttack}
            disabled={loading || !selectedTech}
            className="flex items-center gap-2 bg-[#FFB000] text-[#0a0a0b] px-4 py-1.5 font-bold uppercase tracking-widest text-xs hover:bg-[#FFC940] transition-colors disabled:opacity-50 disabled:cursor-not-allowed pulse-amber"
          >
            {loading ? <XCircle size={14} /> : <Play size={14} />}
            {loading ? "Executing" : "Start Extraction"}
          </button>
        </div>
      </header>

      {/* 2. MAIN WORKSPACE */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Contains Attack Technique Selection and Defense Toggle */}
        <Sidebar
          selected={selectedTech}
          onSelect={setSelectedTech}
          defenseEnabled={defenseEnabled}
          onToggleDefense={() => setDefenseEnabled((prev) => !prev)}
          loading={loading}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 flex overflow-hidden">
            {/* Center-Focused Results Panel: Shows the Prompt and the AI's answer */}
            <div className="flex-1 flex flex-col min-w-0 relative">
              <ResultsPanel
                technique={selectedTech?.name}
                result={result}
                loading={loading}
              />
            </div>
          </div>

          {/* Bottom Terminal: Shows the live log 'System Feed' */}
          <div className="h-64 shrink-0 transition-all border-t border-[#FFB000]/30 shadow-[0_-5px_20px_rgba(255,176,0,0.05)]">
            <TerminalPanel logs={logs} />
          </div>
        </div>
      </div>
    </div>
  );
}
