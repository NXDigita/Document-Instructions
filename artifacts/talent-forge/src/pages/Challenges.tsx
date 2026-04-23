import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { mockChallenges, mockDomains } from "@/data/mockData";
import { Link, useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useMemo } from "react";

const MATERIALS: Record<string, { name: string; E: number; Sy: number }> = {
  steel: { name: "Structural Steel (S275)", E: 200000, Sy: 275 },
  aluminum: { name: "Aluminum 6061-T6", E: 69000, Sy: 276 },
  titanium: { name: "Titanium Grade 5", E: 114000, Sy: 880 },
};
import { Clock, Trophy, Play, CheckCircle2, AlertTriangle, Search, Filter, Cpu } from "lucide-react";

export default function Challenges() {
  const { id } = useParams();
  
  const [activeTab, setActiveTab] = useState("Model Setup");
  const [runState, setRunState] = useState<"idle" | "meshing" | "bc" | "solving" | "results">("idle");
  const [progress, setProgress] = useState(0);
  const [width, setWidth] = useState(50);
  const [height, setHeight] = useState(100);
  const [materialKey, setMaterialKey] = useState<keyof typeof MATERIALS>("steel");
  const [resultSnapshot, setResultSnapshot] = useState<{ stress: number; sf: number; disp: number; volume: number; pass: boolean; material: string } | null>(null);

  // Live compute (preview values)
  const live = useMemo(() => {
    const F = 5000; // N
    const L = 500;  // mm
    const m = MATERIALS[materialKey];
    const I = (width * Math.pow(height, 3)) / 12;          // mm^4
    const stress = (F * L * (height / 2)) / I;             // MPa
    const sf = m.Sy / stress;
    const disp = (F * Math.pow(L, 3)) / (3 * m.E * I);     // mm
    const volume = (width / 1000) * (height / 1000) * (L / 1000); // m^3
    const pass = sf >= 1.5 && disp <= 5.0;
    return { stress, sf, disp, volume, pass, material: m.name };
  }, [width, height, materialKey]);

  // Workspace simulation logic
  useEffect(() => {
    if (runState === "idle" || runState === "results") return;

    let currentProg = 0;
    const interval = setInterval(() => {
      currentProg += 2;
      setProgress(currentProg);

      if (currentProg < 25) setRunState("meshing");
      else if (currentProg < 40) setRunState("bc");
      else if (currentProg < 90) setRunState("solving");
      else if (currentProg >= 100) {
        setResultSnapshot(live);
        setRunState("results");
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [runState, live]);

  const startRun = () => {
    setProgress(0);
    setResultSnapshot(null);
    setRunState("meshing");
  };

  const result = resultSnapshot;

  if (id) {
    const challenge = mockChallenges.find(c => c.id === id) || mockChallenges[0];
    
    return (
      <div className="min-h-screen flex flex-col bg-[#0A0F1E] font-sans h-screen overflow-hidden">
        <Navbar />
        <div className="flex flex-1 mt-16 overflow-hidden">
          
          {/* Left Panel: Brief */}
          <div className="w-[300px] border-r border-[#1F2937] bg-[#111827] flex flex-col overflow-y-auto custom-scrollbar shrink-0">
            <div className="p-4 border-b border-[#1F2937]">
              <Link href="/challenges" className="text-xs text-[#9CA3AF] hover:text-white flex items-center gap-1 mb-3">
                ← Back to Library
              </Link>
              <div className="flex gap-2 mb-2">
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#1F2937] text-[#60A5FA] border border-[#374151]">FEA Structural</span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#1F2937] text-[#FBBF24] border border-[#374151]">{challenge.difficulty}</span>
              </div>
              <h2 className="font-space font-bold text-white text-lg leading-snug">{challenge.title}</h2>
            </div>
            
            <div className="p-4 flex-1 space-y-6">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Objective</h4>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  Design and analyze a cantilever beam subjected to a 5kN point load at its free end. Ensure the maximum von Mises stress does not exceed the material's yield strength with a minimum safety factor of 1.5.
                </p>
              </div>
              
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Specs & Constraints</h4>
                <ul className="text-sm text-[#9CA3AF] space-y-2 list-disc pl-4 marker:text-[#374151]">
                  <li>Length: 500 mm</li>
                  <li>Cross-section: Rectangular (Width W, Height H)</li>
                  <li>Material: Structural Steel (E=200 GPa, Sy=250 MPa)</li>
                  <li>Max allowed displacement: 5.0 mm</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Acceptance Criteria</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-[#9CA3AF]">
                    <div className="w-4 h-4 rounded border border-[#374151] flex items-center justify-center shrink-0"></div>
                    SF ≥ 1.5
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#9CA3AF]">
                    <div className="w-4 h-4 rounded border border-[#374151] flex items-center justify-center shrink-0"></div>
                    Displacement ≤ 5.0 mm
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#9CA3AF]">
                    <div className="w-4 h-4 rounded border border-[#374151] flex items-center justify-center shrink-0"></div>
                    Volume {'<'} 0.005 m³ (minimize mass)
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-[#1F2937] bg-[#0A0F1E]">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-[#9CA3AF]">Reward:</span>
                <span className="text-sm font-mono text-[#F97316] font-bold">{challenge.reward}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#9CA3AF]">Time Left:</span>
                <span className="text-sm font-mono text-white flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#FBBF24]"/> {challenge.due}</span>
              </div>
            </div>
          </div>

          {/* Center Panel: Workspace */}
          <div className="flex-1 flex flex-col bg-[#0A0F1E]">
            <div className="flex border-b border-[#1F2937] bg-[#111827]">
              {["Model Setup", "Mesh Settings", "Load Cases"].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 text-sm font-medium transition-colors ${activeTab === tab ? 'text-[#F97316] border-b-2 border-[#F97316] bg-[#1F2937]/50' : 'text-[#9CA3AF] hover:text-white hover:bg-[#1F2937]/30'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            
            <div className="flex-1 p-6 flex flex-col items-center justify-center relative bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgc3Ryb2tlPSIjM0Q0NzU3IiBzdHJva2Utb3BhY2l0eT0iMC4yIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwb2x5Z29uIHBvaW50cz0iMCAwIDQwIDAgNDAgNDAgMCA0MCIvPjwvZz48L3N2Zz4=')]">
              
              {/* Parameter Editor Floating Panel */}
              <div className="absolute top-6 left-6 bg-[#111827] border border-[#1F2937] rounded-lg p-4 w-64 shadow-2xl">
                <h3 className="text-white text-sm font-bold mb-3">Parameters</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-[#9CA3AF] flex justify-between"><span>Width (W)</span> <span className="font-mono">{width} mm</span></label>
                    <input type="range" min="10" max="100" value={width} onChange={e => setWidth(parseInt(e.target.value))} className="w-full mt-1 accent-[#F97316]" />
                  </div>
                  <div>
                    <label className="text-xs text-[#9CA3AF] flex justify-between"><span>Height (H)</span> <span className="font-mono">{height} mm</span></label>
                    <input type="range" min="20" max="200" value={height} onChange={e => setHeight(parseInt(e.target.value))} className="w-full mt-1 accent-[#F97316]" />
                  </div>
                  <div>
                    <label className="text-xs text-[#9CA3AF]">Material</label>
                    <select value={materialKey} onChange={e => setMaterialKey(e.target.value as keyof typeof MATERIALS)} className="w-full mt-1 bg-[#0A0F1E] border border-[#374151] rounded text-xs text-white p-1">
                      {Object.entries(MATERIALS).map(([key, m]) => (
                        <option key={key} value={key}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="pt-2 mt-2 border-t border-[#1F2937] text-[10px] font-mono text-[#9CA3AF] space-y-1">
                    <div className="flex justify-between"><span>Live SF</span><span className={live.sf >= 1.5 ? "text-[#22C55E]" : "text-[#EF4444]"}>{live.sf.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>Live σ</span><span className="text-white">{live.stress.toFixed(1)} MPa</span></div>
                    <div className="flex justify-between"><span>Live δ</span><span className={live.disp <= 5 ? "text-[#22C55E]" : "text-[#EF4444]"}>{live.disp.toFixed(2)} mm</span></div>
                  </div>
                </div>
              </div>

              {/* Visualization */}
              <div className="relative w-full max-w-lg aspect-[4/3] flex items-center justify-center">
                {runState === "results" ? (
                  <svg viewBox="0 0 500 300" className="w-full h-full drop-shadow-2xl">
                    <defs>
                      <linearGradient id="beam-grad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#FF0000" />
                        <stop offset="15%" stopColor="#FF6B00" />
                        <stop offset="40%" stopColor="#FFFF00" />
                        <stop offset="70%" stopColor="#00FF88" />
                        <stop offset="100%" stopColor="#0080FF" />
                      </linearGradient>
                      <pattern id="mesh-pattern" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#111827" strokeWidth="0.5" opacity="0.3" />
                        <path d="M 0 10 L 10 0" fill="none" stroke="#111827" strokeWidth="0.5" opacity="0.3" />
                      </pattern>
                    </defs>
                    
                    {/* Original outline */}
                    <rect x="50" y="100" width="350" height="40" fill="none" stroke="#374151" strokeWidth="1" strokeDasharray="4 4" />
                    
                    {/* Fixed wall */}
                    <rect x="30" y="50" width="20" height="140" fill="#1F2937" stroke="#374151" strokeWidth="2" />
                    <line x1="15" y1="50" x2="30" y2="65" stroke="#374151" strokeWidth="1" />
                    <line x1="15" y1="70" x2="30" y2="85" stroke="#374151" strokeWidth="1" />
                    <line x1="15" y1="90" x2="30" y2="105" stroke="#374151" strokeWidth="1" />
                    <line x1="15" y1="110" x2="30" y2="125" stroke="#374151" strokeWidth="1" />
                    <line x1="15" y1="130" x2="30" y2="145" stroke="#374151" strokeWidth="1" />
                    <line x1="15" y1="150" x2="30" y2="165" stroke="#374151" strokeWidth="1" />
                    <line x1="15" y1="170" x2="30" y2="185" stroke="#374151" strokeWidth="1" />

                    {/* Deformed beam with stress mapping */}
                    <motion.path 
                      d="M 50 100 Q 250 100, 400 150 L 400 190 Q 250 140, 50 140 Z" 
                      fill="url(#beam-grad)"
                      initial={{ d: "M 50 100 L 400 100 L 400 140 L 50 140 Z" }}
                      animate={{ d: "M 50 100 Q 250 100, 400 150 L 400 190 Q 250 140, 50 140 Z" }}
                      transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
                    />
                    
                    {/* Mesh overlay */}
                    <motion.path 
                      d="M 50 100 Q 250 100, 400 150 L 400 190 Q 250 140, 50 140 Z" 
                      fill="url(#mesh-pattern)"
                      initial={{ d: "M 50 100 L 400 100 L 400 140 L 50 140 Z" }}
                      animate={{ d: "M 50 100 Q 250 100, 400 150 L 400 190 Q 250 140, 50 140 Z" }}
                      transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
                    />

                    {/* Load arrow */}
                    <motion.g 
                      initial={{ y: -50 }} 
                      animate={{ y: 0 }} 
                      transition={{ delay: 1, duration: 0.5 }}
                    >
                      <line x1="380" y1="50" x2="380" y2="140" stroke="#F97316" strokeWidth="3" markerEnd="url(#forceArrow)" />
                      <text x="385" y="90" fill="#F97316" fontSize="12" fontFamily="monospace">5 kN</text>
                    </motion.g>

                    <defs>
                      <marker id="forceArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#F97316" />
                      </marker>
                    </defs>

                    {/* Max Stress annotation */}
                    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
                      <line x1="60" y1="90" x2="60" y2="50" stroke="#fff" strokeWidth="1" strokeDasharray="2 2" />
                      <line x1="60" y1="50" x2="80" y2="50" stroke="#fff" strokeWidth="1" />
                      <rect x="80" y="40" width="100" height="20" fill="#111827" stroke="#374151" rx="2" />
                      <text x="85" y="54" fill="#fff" fontSize="10" fontFamily="monospace">Max: {result ? result.stress.toFixed(0) : "—"} MPa</text>
                    </motion.g>

                    {/* Max Disp annotation */}
                    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}>
                      <line x1="410" y1="140" x2="410" y2="190" stroke="#60A5FA" strokeWidth="1" />
                      <line x1="405" y1="140" x2="415" y2="140" stroke="#60A5FA" strokeWidth="1" />
                      <line x1="405" y1="190" x2="415" y2="190" stroke="#60A5FA" strokeWidth="1" />
                      <rect x="420" y="155" width="70" height="20" fill="#111827" stroke="#1D4ED8" rx="2" />
                      <text x="425" y="169" fill="#60A5FA" fontSize="10" fontFamily="monospace">{result ? result.disp.toFixed(2) : "—"} mm</text>
                    </motion.g>
                  </svg>
                ) : (
                  <svg viewBox="0 0 500 300" className="w-full h-full drop-shadow-lg">
                    {/* Fixed wall */}
                    <rect x="30" y="50" width="20" height="140" fill="#1F2937" stroke="#374151" strokeWidth="2" />
                    
                    {/* Base Beam */}
                    <rect x="50" y="100" width="350" height="40" fill="#4B5563" stroke="#6B7280" strokeWidth="1" />
                    
                    {/* Load arrow */}
                    <line x1="380" y1="50" x2="380" y2="95" stroke="#F97316" strokeWidth="3" markerEnd="url(#forceArrowStatic)" />
                    <text x="385" y="70" fill="#F97316" fontSize="12" fontFamily="monospace">5 kN</text>
                    
                    <defs>
                      <marker id="forceArrowStatic" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#F97316" />
                      </marker>
                    </defs>
                  </svg>
                )}
              </div>

            </div>
          </div>

          {/* Right Panel: Output & Controls */}
          <div className="w-[320px] border-l border-[#1F2937] bg-[#111827] flex flex-col shrink-0">
            <div className="p-4 border-b border-[#1F2937] bg-[#0A0F1E]">
              <button 
                onClick={startRun}
                disabled={runState !== "idle" && runState !== "results"}
                className={`w-full h-12 flex items-center justify-center gap-2 font-bold rounded-md transition-all shadow-[0_4px_12px_rgba(249,115,22,0.2)] ${runState === "idle" || runState === "results" ? 'bg-[#F97316] hover:bg-[#EA6C0A] text-white' : 'bg-[#374151] text-[#9CA3AF] cursor-not-allowed shadow-none'}`}
              >
                {runState === "idle" ? <><Play className="w-4 h-4 fill-current"/> Run Analysis</> : 
                 runState === "results" ? <><Play className="w-4 h-4 fill-current"/> Re-Run Analysis</> : 
                 "Analysis in Progress..."}
              </button>
            </div>
            
            <div className="flex-1 p-4 flex flex-col relative">
              
              {runState === "idle" ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-[#9CA3AF]">
                  <Cpu className="w-12 h-12 text-[#374151] mb-4" />
                  <p className="text-sm">Configure your parameters and click Run Analysis to view results.</p>
                </div>
              ) : (
                <div className="flex flex-col h-full">
                  {/* Progress Bar */}
                  {runState !== "results" && (
                    <div className="mb-6">
                      <div className="flex justify-between text-xs font-mono text-[#60A5FA] mb-2 uppercase">
                        <span>{runState}</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#1F2937] rounded-full overflow-hidden">
                        <div className="h-full bg-[#F97316] transition-all duration-100 ease-linear" style={{width: `${progress}%`}}></div>
                      </div>
                    </div>
                  )}

                  {/* Terminal Log Output */}
                  <div className="bg-[#050A14] border border-[#1F2937] rounded-md p-3 flex-1 overflow-y-auto custom-scrollbar font-mono text-[11px] leading-relaxed">
                    <div className="text-[#60A5FA] mb-2">$ talent-forge run --target cantilever</div>
                    
                    <AnimatePresence>
                      {progress > 5 && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-[#9CA3AF]">[sys] Initializing solver...</motion.div>}
                      {progress > 15 && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-[#22C55E]">[sys] Geometry validated.</motion.div>}
                      
                      {progress > 25 && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-[#9CA3AF] mt-2">[mesh] Generating elements...</motion.div>}
                      {progress > 35 && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-[#22C55E]">[mesh] 12,450 C3D8R elements created.</motion.div>}
                      
                      {progress > 40 && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-[#9CA3AF] mt-2">[bc] Applying fixed constraint (x=0).</motion.div>}
                      {progress > 45 && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-[#9CA3AF]">[bc] Applying point load (x=L, Fy=-5000).</motion.div>}
                      
                      {progress > 60 && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-[#9CA3AF] mt-2">[solve] Assembling stiffness matrix...</motion.div>}
                      {progress > 80 && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-[#60A5FA]">[solve] Iter 1: Residual 4.2e-3</motion.div>}
                      {progress > 85 && <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-[#22C55E]">[solve] Iter 4: Converged (Res: 1.1e-6)</motion.div>}
                      
                      {runState === "results" && result && (
                        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="mt-4 border-t border-[#374151] pt-2">
                          <div className={`font-bold mb-1 ${result.pass ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>ANALYSIS COMPLETE</div>
                          <div className="text-white">Material: {result.material}</div>
                          <div className="text-white">Max Stress: {result.stress.toFixed(1)} MPa</div>
                          <div className="text-white">Safety Factor: {result.sf.toFixed(2)}</div>
                          <div className="text-white">Max Disp.: {result.disp.toFixed(2)} mm</div>
                          <div className={`mt-1 ${result.pass ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
                            Status: {result.pass ? 'PASSED' : `FAILED (${result.sf < 1.5 ? 'SF < 1.5' : 'δ > 5mm'})`}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Results Summary (shows when complete) */}
                  {runState === "results" && result && (
                    <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className={`mt-4 rounded-lg p-4 border ${result.pass ? 'bg-[#052E16]/30 border-[#166534]' : 'bg-[#450A0A]/30 border-[#7F1D1D]'}`}>
                      <div className="flex items-center gap-2 mb-3">
                        {result.pass ? <CheckCircle2 className="w-5 h-5 text-[#22C55E]" /> : <AlertTriangle className="w-5 h-5 text-[#EF4444]" />}
                        <h4 className="font-space font-bold text-white">{result.pass ? 'Analysis Passed' : 'Analysis Failed'}</h4>
                      </div>
                      <div className="space-y-2 text-xs font-mono">
                        <div className="flex justify-between text-[#9CA3AF]">
                          <span>Safety Factor</span>
                          <span className={result.sf >= 1.5 ? 'text-[#22C55E]' : 'text-[#EF4444]'}>{result.sf.toFixed(2)} (Target: ≥1.5)</span>
                        </div>
                        <div className="flex justify-between text-[#9CA3AF]">
                          <span>Max Stress</span>
                          <span className="text-white">{result.stress.toFixed(1)} MPa</span>
                        </div>
                        <div className="flex justify-between text-[#9CA3AF]">
                          <span>Max Disp.</span>
                          <span className={result.disp <= 5 ? 'text-[#22C55E]' : 'text-[#EF4444]'}>{result.disp.toFixed(2)} mm (Target: {'<'}5)</span>
                        </div>
                        <div className="flex justify-between text-[#9CA3AF]">
                          <span>Volume</span>
                          <span className={result.volume < 0.005 ? 'text-[#22C55E]' : 'text-[#FBBF24]'}>{result.volume.toFixed(4)} m³</span>
                        </div>
                      </div>
                      <div className={`mt-4 pt-3 border-t text-xs text-[#9CA3AF] leading-relaxed ${result.pass ? 'border-[#166534]' : 'border-[#7F1D1D]'}`}>
                        <strong className={result.pass ? 'text-[#22C55E]' : 'text-[#EF4444]'}>AI Feedback:</strong>{' '}
                        {result.pass
                          ? `Design meets all targets. Try reducing height to minimize mass while keeping SF ≥ 1.5.`
                          : result.sf < 1.5
                            ? `Increase height (H) to grow the section modulus, or switch to a stronger material like Titanium Grade 5.`
                            : `Increase stiffness — grow height (H) or pick a higher-modulus material to cut deflection.`}
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          </div>
          
        </div>
      </div>
    );
  }

  // Default Challenges Grid
  return (
    <div className="min-h-screen bg-[#0A0F1E] font-sans">
      <Navbar />
      <Sidebar />
      <main className="md:ml-[248px] mt-16 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="font-space font-bold text-3xl text-white mb-2">Mission Control</h1>
            <p className="text-[#9CA3AF]">Select an engineering challenge to prove your skills.</p>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
            <div className="flex gap-2 bg-[#111827] border border-[#1F2937] rounded-md p-1">
              <button className="px-4 py-1.5 text-sm bg-[#1F2937] text-white rounded">All</button>
              <button className="px-4 py-1.5 text-sm text-[#9CA3AF] hover:text-white transition-colors">FEA</button>
              <button className="px-4 py-1.5 text-sm text-[#9CA3AF] hover:text-white transition-colors">CFD</button>
              <button className="px-4 py-1.5 text-sm text-[#9CA3AF] hover:text-white transition-colors">Kinematics</button>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]"/>
              <input type="text" placeholder="Search challenges..." className="w-full h-[36px] bg-[#111827] border border-[#374151] rounded-md pl-9 pr-4 text-sm text-white focus:outline-none focus:border-[#60A5FA]" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockChallenges.map(challenge => (
              <div key={challenge.id} className="bg-[#111827] border border-[#1F2937] rounded-lg p-5 flex flex-col group hover:border-[#F97316] hover:shadow-[0_0_20px_rgba(249,115,22,0.1)] transition-all">
                <div className="flex justify-between items-start mb-3">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#1F2937] text-[#60A5FA] border border-[#374151]">
                    {challenge.domain}
                  </span>
                  <span className={`text-[10px] font-mono font-bold ${
                    challenge.status === 'COMPLETED' ? 'text-[#22C55E]' :
                    challenge.status === 'IN PROGRESS' ? 'text-[#FBBF24]' : 'text-[#9CA3AF]'
                  }`}>
                    {challenge.status}
                  </span>
                </div>
                
                <h3 className="font-space font-semibold text-white text-lg leading-snug mb-2 group-hover:text-[#F97316] transition-colors">{challenge.title}</h3>
                
                <div className="flex items-center gap-4 text-xs text-[#9CA3AF] mb-4 flex-1">
                  <span className="flex items-center gap-1.5"><Trophy className="w-3.5 h-3.5"/> {challenge.difficulty}</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5"/> {challenge.due}</span>
                </div>

                <div className="border-t border-[#1F2937] pt-4 mt-auto">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-mono text-[#F97316]">{challenge.reward}</span>
                  </div>
                  
                  {challenge.progress > 0 && challenge.progress < 100 && (
                    <div className="w-full bg-[#1F2937] h-1.5 rounded-full overflow-hidden mb-4">
                      <div className="bg-[#F97316] h-full" style={{width: `${challenge.progress}%`}}></div>
                    </div>
                  )}

                  <Link href={`/challenges/${challenge.id}`} className={`w-full h-9 flex items-center justify-center text-sm font-medium rounded-md transition-colors ${
                    challenge.status === 'COMPLETED' ? 'bg-[#14532D]/30 text-[#22C55E] border border-[#166534] hover:bg-[#14532D]/50' :
                    'bg-[#F97316] text-white hover:bg-[#EA6C0A]'
                  }`}>
                    {challenge.status === 'COMPLETED' ? 'Review Submission' : challenge.status === 'IN PROGRESS' ? 'Continue Mission' : 'Start Mission'}
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}