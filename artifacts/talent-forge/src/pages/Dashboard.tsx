import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { mockUser, mockRecentSimulations, mockChallenges } from "@/data/mockData";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Plus, Activity, Zap, CheckCircle2, AlertTriangle, XCircle, Search, Trophy } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, Tooltip } from "recharts";

const sparklineData = [
  { value: 4 }, { value: 3 }, { value: 7 }, { value: 5 }, { value: 8 }, 
  { value: 6 }, { value: 9 }, { value: 7 }, { value: 10 }, { value: 12 }, 
  { value: 8 }, { value: 15 }, { value: 11 }, { value: 14 }, { value: 17 }
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0A0F1E] font-sans">
      <Navbar />
      <Sidebar />
      
      <main className="md:ml-[248px] mt-16 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Greeting */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="font-space font-bold text-[28px] text-white mb-1">Good morning, {mockUser.name.split(' ')[0]} 👋</h1>
              <p className="text-[#9CA3AF] text-sm">
                2 simulations running · 1 convergence warning · 4 new project matches
              </p>
            </motion.div>
            <motion.button 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-10 px-4 bg-[#F97316] hover:bg-[#EA6C0A] text-white font-bold rounded-md flex items-center justify-center gap-2 transition-all hover:shadow-[0_4px_12px_rgba(249,115,22,0.4)] text-sm"
            >
              <Plus className="w-4 h-4" /> New Simulation
            </motion.button>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[#111827] border border-[#1F2937] rounded-lg p-5 hover:border-[#F97316] transition-colors relative overflow-hidden group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[#9CA3AF] text-sm font-medium">TFES Score</span>
                <Activity className="w-4 h-4 text-[#F97316]" />
              </div>
              <div className="flex items-end gap-2 mt-4">
                <span className="font-space font-bold text-4xl text-[#F97316]">{mockUser.tfesScore}</span>
                <span className="text-[#6B7280] font-mono text-sm mb-1">/100</span>
              </div>
              <p className="text-[#22C55E] text-xs mt-2 font-medium">+4 this week</p>
              
              {/* Decorative Arc */}
              <svg className="absolute -right-4 -bottom-4 w-24 h-24 opacity-20 group-hover:opacity-40 transition-opacity" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#1F2937" strokeWidth="8" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#F97316" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - mockUser.tfesScore/100)} className="transition-all duration-1000 delay-500" />
              </svg>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[#111827] border border-[#1F2937] rounded-lg p-5 hover:border-[#F97316] transition-colors group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[#9CA3AF] text-sm font-medium">Simulations Run</span>
                <Zap className="w-4 h-4 text-[#60A5FA]" />
              </div>
              <div className="flex justify-between items-end mt-4">
                <div>
                  <div className="font-space font-bold text-4xl text-white">63</div>
                  <p className="text-[#6B7280] text-xs mt-2">17 FEA · 9 CFD</p>
                </div>
                <div className="w-16 h-12">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sparklineData}>
                      <Bar dataKey="value" fill="#60A5FA" radius={[2,2,0,0]} />
                      <Tooltip cursor={{fill: 'transparent'}} content={() => null} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#111827] border border-[#1F2937] rounded-lg p-5 hover:border-[#F97316] transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[#9CA3AF] text-sm font-medium">Safety Factor Avg</span>
                <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
              </div>
              <div className="flex items-end gap-2 mt-4">
                <span className="font-space font-bold text-4xl text-[#60A5FA]">2.7x</span>
              </div>
              <p className="text-[#9CA3AF] text-xs mt-2 truncate">Industry std: {'>'}1.5x — <span className="text-[#22C55E]">✅ Safe</span></p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-[#111827] border border-[#1F2937] rounded-lg p-5 hover:border-[#F97316] transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[#9CA3AF] text-sm font-medium">NFT Badges</span>
                <Trophy className="w-4 h-4 text-[#A78BFA]" />
              </div>
              <div className="flex items-end gap-2 mt-4">
                <span className="font-space font-bold text-4xl text-[#A78BFA]">8</span>
              </div>
              <div className="flex gap-1.5 mt-2">
                {['⚙️', '📐', '🔄', '🌡️', '🌊'].map((icon, i) => (
                  <div key={i} className="w-6 h-6 rounded bg-[#1F2937] flex items-center justify-center text-[10px] border border-[#374151]">
                    {icon}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            
            {/* Recent Simulations */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="xl:col-span-2">
              <div className="bg-[#111827] border border-[#1F2937] rounded-lg overflow-hidden flex flex-col h-[400px]">
                <div className="p-4 border-b border-[#1F2937] flex justify-between items-center bg-[#0D1B2A]">
                  <div>
                    <h2 className="font-space font-semibold text-white">Recent Analysis Deployments</h2>
                    <p className="text-xs text-[#9CA3AF]">Your last 10 simulation runs</p>
                  </div>
                  <Link href="/simforge" className="text-xs font-medium text-[#F97316] hover:text-[#EA6C0A]">View All →</Link>
                </div>
                
                <div className="flex-1 overflow-auto custom-scrollbar">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-[#111827] sticky top-0 border-b border-[#1F2937] text-[#6B7280] font-mono text-[11px] uppercase">
                      <tr>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium">Project</th>
                        <th className="px-4 py-3 font-medium">Type</th>
                        <th className="px-4 py-3 font-medium">Score</th>
                        <th className="px-4 py-3 font-medium">Metric</th>
                        <th className="px-4 py-3 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1F2937]">
                      {mockRecentSimulations.map((sim, i) => (
                        <tr key={i} className="hover:bg-[#1F2937]/30 transition-colors group">
                          <td className="px-4 py-3">
                            {sim.status === 'SAFE' && <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#14532D] text-[#22C55E] border border-[#166534]">● SAFE</span>}
                            {sim.status === 'CRITICAL' && <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#450A0A] text-[#EF4444] border border-[#7F1D1D]">● CRITICAL</span>}
                            {sim.status === 'FAILED' && <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#450A0A] text-[#EF4444] border border-[#991B1B]">● FAILED</span>}
                            {sim.status === 'WARN' && <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#451A03] text-[#FBBF24] border border-[#78350F]">● WARN</span>}
                          </td>
                          <td className="px-4 py-3 font-mono text-[#F9FAFB] text-xs">{sim.project}</td>
                          <td className="px-4 py-3 text-[#9CA3AF] text-xs">{sim.type}</td>
                          <td className="px-4 py-3">
                            <span className={`font-mono text-xs ${sim.score >= 80 ? 'text-[#22C55E]' : sim.score >= 60 ? 'text-[#FBBF24]' : 'text-[#EF4444]'}`}>
                              {sim.score}/100
                            </span>
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-[#60A5FA]">
                            {sim.sf ? `SF: ${sim.sf}` : sim.detail}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Link href={`/simforge/${sim.id}`} className="text-xs text-[#9CA3AF] hover:text-white border border-[#374151] rounded px-2 py-1 bg-transparent group-hover:border-[#60A5FA] group-hover:text-[#60A5FA] transition-colors">
                              {sim.status === 'CRITICAL' || sim.status === 'FAILED' ? 'Debug' : 'Inspect'}
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Active Challenges & FEA Preview */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-col gap-6">
              
              {/* Active Challenges */}
              <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-4">
                <h2 className="font-space font-semibold text-white mb-4">Active Missions</h2>
                <div className="space-y-3">
                  {mockChallenges.slice(0,2).map(challenge => (
                    <div key={challenge.id} className="bg-[#0A0F1E] border border-[#1F2937] rounded p-3 relative overflow-hidden group hover:border-[#F97316] transition-colors cursor-pointer">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-mono text-[#FBBF24] flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24]"></span>
                          {challenge.status}
                        </span>
                        <span className="text-[10px] text-[#9CA3AF]">Due: {challenge.due}</span>
                      </div>
                      <h3 className="font-space text-sm text-white mb-1 leading-snug">{challenge.title}</h3>
                      <p className="text-[11px] text-[#9CA3AF] mb-3">{challenge.domain} · {challenge.difficulty}</p>
                      
                      {challenge.progress > 0 && (
                        <div className="h-1 w-full bg-[#1F2937] rounded-full overflow-hidden mb-2">
                          <div className="h-full bg-[#F97316]" style={{width: `${challenge.progress}%`}}></div>
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-[10px] text-[#60A5FA] font-mono">{challenge.reward.split('+')[0]}</span>
                        <Link href={`/challenges/${challenge.id}`} className="text-[10px] text-[#F97316] font-medium group-hover:underline">
                          Continue →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FEA Preview Widget */}
              <div className="bg-[#111827] border border-[#1F2937] rounded-lg overflow-hidden flex flex-col flex-1">
                <div className="p-3 border-b border-[#1F2937] bg-[#0D1B2A]">
                  <h3 className="font-space text-sm font-semibold text-white">Last FEA Output</h3>
                  <p className="text-[10px] font-mono text-[#9CA3AF] truncate">spur-gear-assembly</p>
                </div>
                <div className="p-4 bg-[#0A0F1E] relative flex-1 min-h-[140px] flex items-center justify-center">
                  {/* Simplified FEA SVG placeholder */}
                  <svg viewBox="0 0 200 100" className="w-full h-full max-w-[180px] drop-shadow-xl">
                    <path d="M 20 80 Q 50 80 80 50 Q 100 20 120 50 Q 150 80 180 80 L 180 100 L 20 100 Z" fill="url(#fea-gradient)" />
                    <defs>
                      <linearGradient id="fea-gradient" x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor="#0080FF" />
                        <stop offset="50%" stopColor="#00FF88" />
                        <stop offset="80%" stopColor="#FFCC00" />
                        <stop offset="100%" stopColor="#FF0000" />
                      </linearGradient>
                    </defs>
                    <circle cx="100" cy="25" r="4" fill="#FF0000" />
                    <line x1="100" y1="25" x2="140" y2="15" stroke="#fff" strokeWidth="1" />
                    <text x="145" y="18" fill="#fff" fontSize="8" fontFamily="monospace">Max: 187.4</text>
                  </svg>
                </div>
                <div className="p-3 border-t border-[#1F2937] bg-[#111827]">
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#9CA3AF]">Safety Factor</span>
                    <span className="text-[#22C55E] font-mono font-medium">2.84 ✅</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#9CA3AF]">Max Disp.</span>
                    <span className="text-[#F9FAFB] font-mono">0.043 mm</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </main>
    </div>
  );
}