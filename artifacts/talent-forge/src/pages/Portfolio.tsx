import { Navbar } from "@/components/layout/Navbar";
import { mockUser, mockBadges, mockDomains, mockRecentSimulations } from "@/data/mockData";
import { useParams, Link } from "wouter";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { ExternalLink, MapPin, Mail, GitBranch, Star, ShieldCheck, Clock } from "lucide-react";

const radarData = [
  { domain: 'FEA Structural', user: 87, avg: 65 },
  { domain: 'CFD Flow', user: 71, avg: 60 },
  { domain: 'CAD Modelling', user: 85, avg: 75 },
  { domain: 'Kinematics', user: 83, avg: 68 },
  { domain: 'Manufacturing', user: 76, avg: 70 },
  { domain: 'Thermal', user: 82, avg: 62 },
];

export default function Portfolio() {
  const { username } = useParams();
  
  return (
    <div className="min-h-screen bg-[#0A0F1E] font-sans">
      <Navbar />
      <main className="pt-24 pb-16 px-4 lg:px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
          
          {/* Left Column: Profile Card */}
          <div className="w-full md:w-80 flex-shrink-0 flex flex-col gap-6">
            <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-6 text-center relative overflow-hidden">
              {/* Background accent */}
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#1F2937] to-transparent pointer-events-none"></div>
              
              <div className="relative w-32 h-32 mx-auto mb-4">
                <div className="w-full h-full rounded-full bg-[#0A0F1E] border-4 border-[#1F2937] flex items-center justify-center relative z-10">
                  <span className="text-5xl text-[#9CA3AF] font-bold font-space">{mockUser.avatar}</span>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-[#14532D] text-[#22C55E] border border-[#166534] rounded-full px-2 py-1 text-[10px] font-mono z-20 flex items-center gap-1 shadow-lg">
                  <ShieldCheck className="w-3 h-3" /> VERIFIED
                </div>
              </div>
              
              <h1 className="font-space font-bold text-2xl text-white mb-1">{mockUser.name}</h1>
              <p className="text-[#9CA3AF] text-sm font-mono mb-4">@{username}</p>
              
              <p className="text-sm text-[#F9FAFB] leading-relaxed mb-6">
                Mechanical Design Engineer specializing in structural FEA and generative design. 
                Focusing on lightweight aerospace components.
              </p>

              <div className="flex flex-col gap-3 text-sm text-[#9CA3AF] mb-6">
                <div className="flex items-center justify-center gap-2"><MapPin className="w-4 h-4"/> Bangalore, India</div>
                <div className="flex items-center justify-center gap-2"><Mail className="w-4 h-4"/> Contact Employer View</div>
              </div>

              <button className="w-full h-10 bg-[#F97316] hover:bg-[#EA6C0A] text-white font-bold rounded-md transition-all shadow-[0_4px_12px_rgba(249,115,22,0.2)]">
                Hire / Contact
              </button>
            </div>

            {/* TFES Gauge Card */}
            <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-6 flex flex-col items-center text-center">
              <h3 className="font-space font-semibold text-white mb-4">Talent Forge Engine Score</h3>
              <div className="relative w-40 h-40 flex items-center justify-center mb-2">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#1F2937" strokeWidth="8" />
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#F97316" strokeWidth="8" strokeDasharray="282.7" strokeDashoffset={282.7 * (1 - mockUser.tfesScore/100)} className="drop-shadow-[0_0_8px_rgba(249,115,22,0.6)]" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-space font-bold text-4xl text-white">{mockUser.tfesScore}</span>
                  <span className="text-[10px] text-[#9CA3AF] font-mono">/100</span>
                </div>
              </div>
              <p className="text-xs text-[#9CA3AF]">Top 8% of all candidates globally</p>
            </div>
            
            {/* Stats Strip */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#111827] border border-[#1F2937] rounded p-4 text-center">
                <div className="text-2xl font-space font-bold text-white mb-1">63</div>
                <div className="text-[10px] uppercase tracking-wider text-[#9CA3AF]">Simulations</div>
              </div>
              <div className="bg-[#111827] border border-[#1F2937] rounded p-4 text-center">
                <div className="text-2xl font-space font-bold text-white mb-1">2.7x</div>
                <div className="text-[10px] uppercase tracking-wider text-[#9CA3AF]">Avg Safety</div>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="flex-1 flex flex-col gap-8">
            
            {/* Best Work Highlight */}
            <div>
              <h2 className="font-space font-bold text-2xl text-white mb-4">Featured Work</h2>
              <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-1 overflow-hidden group hover:border-[#F97316] transition-colors relative">
                <div className="absolute top-4 right-4 bg-[#0A0F1E]/80 backdrop-blur border border-[#374151] rounded px-3 py-1 flex items-center gap-2">
                  <span className="text-xs font-mono text-[#22C55E]">SF: 2.84</span>
                  <span className="text-[#374151]">|</span>
                  <span className="text-xs font-mono text-[#F9FAFB]">89/100</span>
                </div>
                
                {/* SVG Visual */}
                <div className="h-64 bg-[#0D1B2A] rounded flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#60A5FA 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
                  <svg viewBox="0 0 400 300" className="w-full h-full max-w-[500px]">
                    <defs>
                      <linearGradient id="gear-grad" x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor="#0080FF" />
                        <stop offset="40%" stopColor="#00FF88" />
                        <stop offset="70%" stopColor="#FFCC00" />
                        <stop offset="100%" stopColor="#FF0000" />
                      </linearGradient>
                    </defs>
                    <path 
                      d="M 100 250 C 100 250, 100 180, 130 120 C 145 80, 160 50, 180 20 C 190 0, 210 0, 220 20 C 240 50, 255 80, 270 120 C 300 180, 300 250, 300 250 Z"
                      fill="url(#gear-grad)"
                      stroke="#111827"
                      strokeWidth="2"
                    />
                    <circle cx="200" cy="50" r="10" fill="#FF0000" opacity="0.6" filter="blur(4px)" />
                    <line x1="200" y1="50" x2="300" y2="40" stroke="#fff" strokeWidth="1" strokeDasharray="2,2" />
                    <text x="305" y="44" fill="#fff" fontSize="12" fontFamily="monospace">Max: 187 MPa</text>
                  </svg>
                </div>
                
                <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-space font-semibold text-lg text-white mb-1">Spur Gear Assembly FEA</h3>
                    <p className="text-sm text-[#9CA3AF]">Structural analysis of a 4-stage planetary reduction gear.</p>
                  </div>
                  <button className="h-9 px-4 border border-[#374151] hover:border-[#60A5FA] hover:text-[#60A5FA] text-[#9CA3AF] text-xs font-medium rounded-md flex items-center justify-center gap-2 transition-colors whitespace-nowrap">
                    View Full Report <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Radar Chart */}
              <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-5">
                <h3 className="font-space font-semibold text-white mb-4">Competency Radar</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                      <PolarGrid stroke="#374151" />
                      <PolarAngleAxis dataKey="domain" tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name="User" dataKey="user" stroke="#F97316" fill="#F97316" fillOpacity={0.4} />
                      <Radar name="Domain Avg" dataKey="avg" stroke="#6B7280" strokeDasharray="3 3" fill="none" />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Verified Credentials */}
              <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-5 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-space font-semibold text-white">Verified Credentials</h3>
                  <span className="text-xs text-[#60A5FA] cursor-pointer hover:underline">View all 8</span>
                </div>
                <div className="space-y-3 flex-1 overflow-auto custom-scrollbar">
                  {mockBadges.slice(0,4).map((badge, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-[#0A0F1E] border border-[#1F2937] rounded group hover:border-[#F97316] transition-colors cursor-pointer">
                      <div className="text-2xl w-10 h-10 flex items-center justify-center bg-[#111827] rounded shrink-0 border border-[#374151] group-hover:border-[#F97316]/50 transition-colors">
                        {badge.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-space font-semibold text-white truncate">{badge.title}</div>
                        <div className="text-[10px] text-[#9CA3AF] font-mono truncate">{badge.level} · {badge.score}/100</div>
                      </div>
                      <ShieldCheck className="w-4 h-4 text-[#22C55E] shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Design Timeline / Recent Activity */}
            <div>
              <h2 className="font-space font-bold text-2xl text-white mb-4">Recent Deployments</h2>
              <div className="bg-[#111827] border border-[#1F2937] rounded-lg overflow-hidden">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-[#1a2232] border-b border-[#1F2937] text-[#6B7280] font-mono text-[11px] uppercase">
                    <tr>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Project</th>
                      <th className="px-4 py-3 font-medium">Type</th>
                      <th className="px-4 py-3 font-medium">Score</th>
                      <th className="px-4 py-3 font-medium text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F2937]">
                    {mockRecentSimulations.slice(0, 5).map((sim, i) => (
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
                        <td className="px-4 py-3 text-right text-[#9CA3AF] text-xs font-mono">
                          {sim.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}