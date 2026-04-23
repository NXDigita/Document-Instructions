import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { useParams } from "wouter";
import { mockRecentSimulations, terminalLogText } from "@/data/mockData";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertTriangle, XCircle, Cpu, ShieldCheck, Download, Share2 } from "lucide-react";

const STAGES = [
  "Init", "Import", "Mesh", "Boundary", "Solve", "Results", "Certify"
];

export default function SimForgeRun() {
  const { runId } = useParams();
  const sim = mockRecentSimulations.find(s => s.id === runId) || mockRecentSimulations[0];
  
  const [activeTab, setActiveTab] = useState("Analysis Log");
  const [logLines, setLogLines] = useState<string[]>([]);
  const [currentStage, setCurrentStage] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showDisplacement, setShowDisplacement] = useState(false);
  
  const logContainerRef = useRef<HTMLDivElement>(null);
  const fullLog = terminalLogText.split('\n');

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < fullLog.length) {
        const line = fullLog[currentIndex];
        setLogLines(prev => [...prev, line]);
        
        // Update stage based on log content
        if (line.includes("Stage 1:")) setCurrentStage(0);
        else if (line.includes("Stage 2:")) setCurrentStage(1);
        else if (line.includes("Stage 3:")) setCurrentStage(1); // Merge material into import for display
        else if (line.includes("Stage 4:")) setCurrentStage(2);
        else if (line.includes("Stage 5:")) setCurrentStage(3);
        else if (line.includes("Stage 6:")) setCurrentStage(4);
        else if (line.includes("Stage 7:")) setCurrentStage(5);
        else if (line.includes("Stage 8:")) setCurrentStage(6);
        else if (line.includes("ANALYSIS COMPLETE")) setIsComplete(true);
        
        currentIndex++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
        setCurrentStage(6);
      }
    }, 160);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logLines]);

  return (
    <div className="min-h-screen bg-[#0A0F1E] font-sans">
      <Navbar />
      <Sidebar />
      <main className="md:ml-[248px] mt-16 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Header Bar */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-4 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                {isComplete ? (
                  sim.status === 'SAFE' ? <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#14532D] text-[#22C55E] border border-[#166534]">● SAFE</span> :
                  sim.status === 'CRITICAL' ? <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#450A0A] text-[#EF4444] border border-[#7F1D1D]">● CRITICAL</span> :
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#451A03] text-[#FBBF24] border border-[#78350F]">● WARN</span>
                ) : (
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#1C1917] text-[#FBBF24] border border-[#78350F]"><span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24] mr-1.5 animate-pulse"></span> RUNNING</span>
                )}
                <span className="font-mono text-[#F9FAFB] text-sm">{sim.project}</span>
                {isComplete && <span className="font-mono text-[#22C55E] text-sm">{sim.score}/100</span>}
                {isComplete && sim.sf && <span className="font-mono text-[#60A5FA] text-sm">SF: {sim.sf}</span>}
              </div>
              <div className="text-xs text-[#9CA3AF] font-mono flex flex-wrap gap-x-4 gap-y-1">
                <span>Started: 3:22:08 PM</span>
                <span>Duration: {isComplete ? sim.duration : "..."}</span>
                <span>Analysis: {sim.type}</span>
                <span>Material: AISI 1045 Steel</span>
                <span>Load: 450 N·m Torque</span>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button className="h-8 w-8 flex items-center justify-center border border-[#374151] rounded hover:text-white hover:border-[#60A5FA] transition-colors"><Download className="w-4 h-4"/></button>
              <button className="h-8 w-8 flex items-center justify-center border border-[#374151] rounded hover:text-white hover:border-[#60A5FA] transition-colors"><Share2 className="w-4 h-4"/></button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-[#1F2937] mb-6 text-sm overflow-x-auto custom-scrollbar">
            {["Analysis Log", "Stress Map", "Score Report", "Raw Data"].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 whitespace-nowrap transition-colors flex items-center gap-2 ${activeTab === tab ? 'text-[#F97316] border-b-2 border-[#F97316] font-medium' : 'text-[#9CA3AF] hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-lg overflow-hidden flex flex-col h-[600px]">
            
            {activeTab === "Analysis Log" && (
              <>
                {/* Pipeline Stage Bar */}
                <div className="p-4 border-b border-[#1F2937] bg-[#0D1B2A] flex items-center overflow-x-auto custom-scrollbar">
                  <div className="flex items-center min-w-max px-2">
                    {STAGES.map((stage, i) => {
                      const status = i < currentStage ? "complete" : i === currentStage ? (isComplete ? "complete" : "running") : "pending";
                      return (
                        <div key={stage} className="flex items-center">
                          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border ${
                            status === "complete" ? "bg-[#14532D]/30 border-[#166534] text-[#22C55E]" :
                            status === "running" ? "bg-[#451A03]/30 border-[#78350F] text-[#FBBF24]" :
                            "bg-[#1F2937]/50 border-[#374151] text-[#6B7280]"
                          }`}>
                            {status === "running" && <span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24] animate-ping"></span>}
                            {status === "complete" && <CheckCircle2 className="w-3 h-3" />}
                            {i+1} {stage}
                          </div>
                          {i < STAGES.length - 1 && (
                            <div className={`w-8 h-px mx-1 ${i < currentStage ? "bg-[#166534]" : "bg-[#374151]"}`}></div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Terminal Log */}
                <div className="flex-1 bg-[#050A14] relative">
                  <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-[#F97316]"></div>
                  <div 
                    ref={logContainerRef}
                    className="h-full p-4 md:p-6 overflow-y-auto font-mono text-[13px] leading-relaxed custom-scrollbar"
                  >
                    {logLines.map((line, i) => {
                      let className = "text-[#F9FAFB]";
                      if (line.includes("✓") || line.includes("SAFE") || line.includes("PASSED") || line.includes("ACCEPTABLE") || line.includes("CONVERGED")) className = "text-[#22C55E]";
                      else if (line.includes("⚠") || line.includes("WARN")) className = "text-[#FBBF24]";
                      else if (line.includes("❌") || line.includes("FAIL") || line.includes("CRITICAL")) className = "text-[#EF4444]";
                      else if (line.includes("→") || line.startsWith("───")) className = "text-[#60A5FA]";
                      else if (line.includes("█")) className = "text-[#F97316]";

                      return (
                        <div key={i} className={`${className} whitespace-pre-wrap break-all`}>
                          {line}
                        </div>
                      );
                    })}
                    {!isComplete && (
                      <span className="inline-block w-2 h-4 bg-white animate-pulse mt-1 ml-1 align-middle"></span>
                    )}
                  </div>
                </div>
              </>
            )}

            {activeTab === "Stress Map" && (
              <div className="flex flex-col h-full">
                {/* Top Panel: SVG Visualization */}
                <div className="h-[320px] bg-[#0D1B2A] relative border-b border-[#1F2937] p-4 flex items-center justify-center overflow-hidden">
                  
                  {/* Displacement Toggle */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-[#111827] border border-[#1F2937] rounded px-3 py-1.5 shadow-lg">
                    <input 
                      type="checkbox" 
                      id="dispToggle" 
                      checked={showDisplacement}
                      onChange={(e) => setShowDisplacement(e.target.checked)}
                      className="accent-[#F97316] w-4 h-4"
                    />
                    <label htmlFor="dispToggle" className="text-xs text-white font-mono cursor-pointer select-none">Show Displacement (×200)</label>
                  </div>

                  {/* FEA Stress Map SVG */}
                  <svg viewBox="0 0 400 300" className="w-full h-full max-w-[600px] drop-shadow-2xl">
                    <defs>
                      <linearGradient id="tooth-grad" x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor="#0080FF" />
                        <stop offset="30%" stopColor="#00FF88" />
                        <stop offset="60%" stopColor="#FFCC00" />
                        <stop offset="80%" stopColor="#FF6B00" />
                        <stop offset="95%" stopColor="#FF0000" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {/* Background Grid */}
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1F2937" strokeWidth="0.5" />
                    </pattern>
                    <rect width="400" height="300" fill="url(#grid)" />

                    <g transform="translate(100, 40)">
                      {/* Base Gear Tooth */}
                      <motion.path 
                        d="M 50 200 C 50 200, 50 150, 70 100 C 80 70, 90 40, 100 20 C 110 0, 130 0, 140 20 C 150 40, 160 70, 170 100 C 190 150, 190 200, 190 200 Z"
                        fill="url(#tooth-grad)"
                        stroke="#111827"
                        strokeWidth="2"
                        initial={false}
                        animate={showDisplacement ? { d: "M 60 200 C 60 200, 65 150, 90 100 C 105 70, 120 40, 135 25 C 150 10, 170 15, 175 35 C 180 55, 180 80, 185 110 C 195 155, 190 200, 190 200 Z" } : { d: "M 50 200 C 50 200, 50 150, 70 100 C 80 70, 90 40, 100 20 C 110 0, 130 0, 140 20 C 150 40, 160 70, 170 100 C 190 150, 190 200, 190 200 Z" }}
                        transition={{ type: "spring", bounce: 0.5 }}
                      />
                      
                      {/* Hotspot indicators */}
                      <circle cx="65" cy="170" r="8" fill="#FF0000" filter="url(#glow)" opacity="0.8" />
                      
                      {/* Annotations */}
                      <g className="annotations text-[10px] font-mono">
                        {/* Max Stress */}
                        <line x1="60" y1="170" x2="-20" y2="170" stroke="#fff" strokeWidth="1" strokeDasharray="2,2" />
                        <rect x="-100" y="162" width="75" height="16" fill="#111827" stroke="#374151" rx="2" />
                        <text x="-95" y="173" fill="#fff">Max: 187.4</text>
                        
                        {/* Min Stress */}
                        <line x1="120" y1="190" x2="220" y2="190" stroke="#fff" strokeWidth="1" strokeDasharray="2,2" />
                        <rect x="220" y="182" width="70" height="16" fill="#111827" stroke="#374151" rx="2" />
                        <text x="225" y="193" fill="#fff">Min: 8.3</text>
                        
                        {/* Contact */}
                        <line x1="150" y1="50" x2="220" y2="50" stroke="#FBBF24" strokeWidth="1" strokeDasharray="2,2" />
                        <rect x="220" y="42" width="80" height="16" fill="#111827" stroke="#78350F" rx="2" />
                        <text x="225" y="53" fill="#FBBF24">Contact: 412</text>
                      </g>

                      {/* Displacement Arrows */}
                      <AnimatePresence>
                        {showDisplacement && (
                          <motion.g 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }}
                            className="stroke-[#60A5FA]"
                          >
                            <path d="M 100 20 L 135 25" strokeWidth="2" markerEnd="url(#arrow)" />
                            <path d="M 140 20 L 175 35" strokeWidth="2" markerEnd="url(#arrow)" />
                            <path d="M 70 100 L 90 100" strokeWidth="2" markerEnd="url(#arrow)" />
                            <path d="M 170 100 L 185 110" strokeWidth="2" markerEnd="url(#arrow)" />
                            <defs>
                              <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                <path d="M 0 0 L 10 5 L 0 10 z" fill="#60A5FA" />
                              </marker>
                            </defs>
                          </motion.g>
                        )}
                      </AnimatePresence>
                    </g>
                  </svg>

                  {/* Color Scale Legend */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-[#111827]/80 backdrop-blur p-2 rounded border border-[#1F2937]">
                    <div className="flex flex-col justify-between h-48 font-mono text-[10px] text-right text-white">
                      <span>200+ MPa</span>
                      <span>150 MPa</span>
                      <span>100 MPa</span>
                      <span>50 MPa</span>
                      <span>20 MPa</span>
                      <span>0 MPa</span>
                    </div>
                    <div className="w-4 h-48 rounded bg-gradient-to-b from-[#FF0000] via-[#FFCC00] to-[#0080FF]"></div>
                  </div>
                </div>

                {/* Bottom Panel: Analysis Data */}
                <div className="flex-1 p-4 grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#0A0F1E]">
                  <div className="bg-[#111827] border border-[#1F2937] rounded p-3">
                    <h4 className="text-xs text-[#9CA3AF] mb-2 uppercase tracking-wider">Stress Summary</h4>
                    <p className="font-mono text-sm text-[#EF4444] mb-1">Peak: 187.4 MPa</p>
                    <p className="font-mono text-[10px] text-white mb-2">Loc: Root Fillet</p>
                    <p className="font-mono text-xs text-[#60A5FA]">Yield: 530 MPa</p>
                    <p className="font-mono text-[10px] text-[#22C55E]">Margin: 342.6 MPa</p>
                  </div>
                  <div className="bg-[#111827] border border-[#1F2937] rounded p-3">
                    <h4 className="text-xs text-[#9CA3AF] mb-2 uppercase tracking-wider">Safety Factor</h4>
                    <p className="font-space font-bold text-xl text-[#22C55E] mb-1">2.84 <span className="text-sm">✅</span></p>
                    <p className="text-[10px] text-[#9CA3AF] mb-2">Threshold: SF ≥ 1.5</p>
                    <div className="w-full bg-[#1F2937] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#22C55E] h-full" style={{width: '89.3%'}}></div>
                    </div>
                    <p className="text-[10px] text-[#22C55E] mt-1">89.3% safety margin</p>
                  </div>
                  <div className="bg-[#111827] border border-[#1F2937] rounded p-3">
                    <h4 className="text-xs text-[#9CA3AF] mb-2 uppercase tracking-wider">Displacement</h4>
                    <p className="font-mono text-sm text-white mb-1">Max: 0.043 mm</p>
                    <p className="font-mono text-[10px] text-[#9CA3AF] mb-2">Loc: Tooth tip</p>
                    <p className="text-[10px] text-white">Within tol: <span className="text-[#22C55E]">✅ ({'<'}0.1 mm)</span></p>
                  </div>
                  <div className="bg-[#111827] border border-[#1F2937] rounded p-3">
                    <h4 className="text-xs text-[#9CA3AF] mb-2 uppercase tracking-wider">Mesh Info</h4>
                    <p className="font-mono text-xs text-[#9CA3AF] mb-1">Elems: <span className="text-white">42,800</span></p>
                    <p className="font-mono text-xs text-[#9CA3AF] mb-1">Nodes: <span className="text-white">64,200</span></p>
                    <p className="font-mono text-xs text-[#9CA3AF] mb-1">Jacobian: <span className="text-[#22C55E]">0.92 ✅</span></p>
                    <p className="font-mono text-xs text-[#9CA3AF]">Converg: <span className="text-[#22C55E]">2.1e-6 ✅</span></p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "Score Report" && (
              <div className="p-6 h-full overflow-y-auto custom-scrollbar flex flex-col md:flex-row gap-8 bg-[#0A0F1E]">
                
                <div className="flex-1">
                  <h3 className="font-space font-semibold text-white text-lg mb-6">Detailed Performance Breakdown</h3>
                  
                  <div className="space-y-6">
                    {[
                      { name: "Geometry Validity", score: 100 },
                      { name: "Mesh Quality", score: 90 },
                      { name: "Boundary Conditions", score: 100 },
                      { name: "Solver Convergence", score: 95 },
                      { name: "Safety Factor Margin", score: 60, warn: true }
                    ].map((item, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-sm text-white font-medium">{item.name}</span>
                          <span className="font-mono text-xs text-[#9CA3AF]">{item.score}/100</span>
                        </div>
                        <div className="w-full bg-[#1F2937] h-2 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${item.warn ? 'bg-[#FBBF24]' : 'bg-[#F97316]'}`} 
                            style={{width: `${item.score}%`}}
                          ></div>
                        </div>
                        {item.warn && <p className="text-[10px] text-[#FBBF24] mt-1">⚠ SF could improve with optimized root profile</p>}
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 p-4 border border-[#F97316] bg-[#F97316]/5 rounded-lg flex items-center justify-between">
                    <div>
                      <div className="text-xs text-[#9CA3AF] uppercase tracking-wider mb-1">Total Score</div>
                      <div className="font-space font-bold text-3xl text-white">89<span className="text-[#9CA3AF] text-xl">/100</span></div>
                    </div>
                    <div className="text-right">
                      <ShieldCheck className="w-8 h-8 text-[#F97316] mb-1 inline-block" />
                      <div className="text-xs text-[#22C55E]">Credential Minted</div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <h3 className="font-space font-semibold text-white text-lg mb-2">AI Feedback & Insights</h3>
                  
                  <div className="bg-[#111827] border border-[#1F2937] p-4 rounded-lg flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0 mt-0.5" />
                    <p className="text-sm text-[#9CA3AF] leading-relaxed">
                      Excellent mesh refinement at the root fillet zone. Your 0.5mm local refinement captured stress concentration accurately — Jacobian of 0.92 is well above threshold.
                    </p>
                  </div>
                  
                  <div className="bg-[#111827] border border-[#1F2937] p-4 rounded-lg flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0 mt-0.5" />
                    <p className="text-sm text-[#9CA3AF] leading-relaxed">
                      Boundary conditions are correctly applied — no rigid body modes detected. Fixed bore constraint is appropriate.
                    </p>
                  </div>
                  
                  <div className="bg-[#451A03]/30 border border-[#78350F] p-4 rounded-lg flex gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#FBBF24] shrink-0 mt-0.5" />
                    <p className="text-sm text-[#FBBF24] leading-relaxed">
                      Safety factor of 2.84 is safe but could be improved. Consider profile-shifted gear geometry or undercut correction to reduce root stress by ~15–20%.
                    </p>
                  </div>
                  
                  <div className="bg-[#1C2538] border border-[#1D4ED8] p-4 rounded-lg flex gap-3">
                    <span className="text-lg shrink-0 -mt-0.5">💡</span>
                    <p className="text-sm text-[#60A5FA] leading-relaxed">
                      Tip: Try increasing module from 2mm to 2.5mm on the pinion to improve bending strength at root fillet.
                    </p>
                  </div>

                  <button className="w-full mt-4 h-10 bg-[#F97316] hover:bg-[#EA6C0A] text-white font-bold rounded-md transition-all shadow-[0_4px_12px_rgba(249,115,22,0.2)]">
                    Improve Design and Re-Deploy →
                  </button>
                </div>
                
              </div>
            )}

            {activeTab === "Raw Data" && (
              <div className="p-6 h-full overflow-y-auto custom-scrollbar bg-[#0A0F1E] font-mono text-[13px] text-[#9CA3AF] leading-relaxed">
                <pre>{JSON.stringify({
                  runId: "run-001",
                  project: "spur-gear-assembly",
                  hash: "d7a3f1...",
                  mesh: { nodes: 64200, elements: 42800, type: "C3D4", jacobian: 0.92 },
                  materials: { id: "AISI 1045", E: 205000, nu: 0.29, Sy: 530 },
                  solver: { type: "PARDISO", dof: 192600, residual: 2.1e-6, iterations: 47 },
                  results: { max_vm_stress: 187.4, max_disp: 0.043, reaction_force: 6842 }
                }, null, 2)}</pre>
              </div>
            )}

          </div>

        </div>
      </main>
    </div>
  );
}