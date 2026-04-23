import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { mockUser, mockDomains, mockBadges } from "@/data/mockData";
import { Link } from "wouter";
import { AreaChart, Area, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { ShieldCheck, ExternalLink, QrCode, Eye, Share2 } from "lucide-react";

const trendData = [
  { date: '1 Dec', score: 72, avg: 70 },
  { date: '5 Dec', score: 75, avg: 71 },
  { date: '10 Dec', score: 71, avg: 72 },
  { date: '15 Dec', score: 78, avg: 73 },
  { date: '20 Dec', score: 82, avg: 75 },
  { date: '25 Dec', score: 79, avg: 76 },
  { date: '1 Jan', score: 85, avg: 78 },
  { date: '5 Jan', score: 84, avg: 79 },
  { date: '10 Jan', score: 88, avg: 81 },
  { date: '15 Jan', score: 86, avg: 82 },
];

const safetyFactorData = [
  { run: '1', sf: 1.2 },
  { run: '2', sf: 1.4 },
  { run: '3', sf: 1.8 },
  { run: '4', sf: 1.7 },
  { run: '5', sf: 2.1 },
  { run: '6', sf: 2.4 },
  { run: '7', sf: 2.2 },
  { run: '8', sf: 2.7 },
  { run: '9', sf: 2.84 },
];

const radarData = [
  { domain: 'FEA Structural', user: 87, avg: 65 },
  { domain: 'CFD Flow', user: 71, avg: 60 },
  { domain: 'CAD Modelling', user: 85, avg: 75 },
  { domain: 'Kinematics', user: 83, avg: 68 },
  { domain: 'Manufacturing', user: 76, avg: 70 },
  { domain: 'Thermal', user: 82, avg: 62 },
];

export default function MechEdge() {
  return (
    <div className="min-h-screen bg-[#0A0F1E] font-sans">
      <Navbar />
      <Sidebar />
      <main className="md:ml-[248px] mt-16 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Header Row */}
          <div className="mb-6">
            <h1 className="font-space font-bold text-2xl text-white mb-1 flex items-center gap-2">
              MechEdge <span className="text-[#9CA3AF] font-normal">·</span> <span className="text-[#60A5FA]">{mockUser.username}</span>
            </h1>
            <p className="text-[#9CA3AF] text-sm mb-3">Your engineering performance. Globally distributed. Employer-ready.</p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-mono bg-[#14532D]/30 text-[#22C55E] border border-[#166534]">● Active Profile</span>
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-mono bg-[#111827] text-[#9CA3AF] border border-[#374151]">8 Credentials</span>
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-mono bg-[#111827] text-[#9CA3AF] border border-[#374151]">63 Simulations</span>
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-mono bg-[#111827] text-[#9CA3AF] border border-[#374151]">Last run: 1h ago</span>
            </div>
          </div>

          {/* Overview Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 bg-[#111827] border border-[#1F2937] rounded-lg overflow-hidden mb-8 divide-x divide-y lg:divide-y-0 divide-[#1F2937]">
            <div className="p-4 text-center">
              <div className="text-xs text-[#9CA3AF] font-medium mb-1">TFES Score</div>
              <div className="font-space font-bold text-3xl text-white mb-1">{mockUser.tfesScore}<span className="text-[#6B7280] text-lg">/100</span></div>
              <div className="text-[10px] text-[#22C55E] font-medium">↑ +4 this week</div>
            </div>
            <div className="p-4 text-center">
              <div className="text-xs text-[#9CA3AF] font-medium mb-1">Simulations</div>
              <div className="font-space font-bold text-3xl text-white mb-1">63</div>
              <div className="text-[10px] text-[#9CA3AF] font-medium">17 this month</div>
            </div>
            <div className="p-4 text-center">
              <div className="text-xs text-[#9CA3AF] font-medium mb-1">Avg Safety Factor</div>
              <div className="font-space font-bold text-3xl text-white mb-1">2.7x</div>
              <div className="text-[10px] text-[#22C55E] font-medium">↑ from 2.4x</div>
            </div>
            <div className="p-4 text-center">
              <div className="text-xs text-[#9CA3AF] font-medium mb-1">Profile Views</div>
              <div className="font-space font-bold text-3xl text-white mb-1">347</div>
              <div className="text-[10px] text-[#60A5FA] font-medium">52 today</div>
            </div>
          </div>

          {/* Charts Row 1 */}
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            
            {/* Trend Chart */}
            <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-space font-semibold text-white">Analysis Score Trend</h3>
                <div className="flex bg-[#0A0F1E] border border-[#374151] rounded text-[10px] overflow-hidden">
                  <button className="px-2 py-1 hover:bg-[#1F2937] text-[#9CA3AF]">7D</button>
                  <button className="px-2 py-1 bg-[#1F2937] text-white">30D</button>
                  <button className="px-2 py-1 hover:bg-[#1F2937] text-[#9CA3AF]">90D</button>
                  <button className="px-2 py-1 hover:bg-[#1F2937] text-[#9CA3AF]">All Time</button>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F97316" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#F97316" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                    <XAxis dataKey="date" stroke="#6B7280" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6B7280" fontSize={10} tickLine={false} axisLine={false} domain={['dataMin - 5', 'dataMax + 5']} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '4px', fontSize: '12px' }}
                      itemStyle={{ color: '#F9FAFB' }}
                    />
                    <Area type="monotone" dataKey="score" stroke="#F97316" strokeWidth={2} fillOpacity={1} fill="url(#colorScore)" name="Score" />
                    <Line type="monotone" dataKey="avg" stroke="#60A5FA" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="7-day MA" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Safety Factor History */}
            <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-5">
              <h3 className="font-space font-semibold text-white mb-4">Safety Factor History</h3>
              <div className="h-64 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={safetyFactorData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                    <XAxis dataKey="run" stroke="#6B7280" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6B7280" fontSize={10} tickLine={false} axisLine={false} domain={[0, 4]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '4px', fontSize: '12px' }}
                    />
                    {/* Zones (Approximated with Reference Areas if recharts had them easily, or just styled lines) */}
                    <ReferenceLine y={1.0} stroke="#EF4444" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'FAILURE ZONE', fill: '#EF4444', fontSize: 10 }} />
                    <ReferenceLine y={1.5} stroke="#FBBF24" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'MINIMUM SAFE', fill: '#FBBF24', fontSize: 10 }} />
                    <ReferenceLine y={2.5} stroke="#22C55E" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'INDUSTRY TARGET', fill: '#22C55E', fontSize: 10 }} />
                    <Line type="stepAfter" dataKey="sf" stroke="#F97316" strokeWidth={2} dot={{ r: 3, fill: '#111827', stroke: '#F97316', strokeWidth: 2 }} name="Safety Factor" />
                  </LineChart>
                </ResponsiveContainer>
                {/* Background color zones simulated */}
                <div className="absolute inset-0 pointer-events-none z-[-1] flex flex-col justify-end pt-[5px] pb-[20px] pl-[30px] pr-[10px]">
                  <div className="h-[37.5%] w-full bg-[#22C55E]/5 border-b border-[#22C55E]/10"></div>
                  <div className="h-[25%] w-full bg-[#FBBF24]/5 border-b border-[#FBBF24]/10"></div>
                  <div className="h-[12.5%] w-full bg-[#EF4444]/5"></div>
                  <div className="h-[25%] w-full bg-[#EF4444]/5"></div>
                </div>
              </div>
            </div>

          </div>

          {/* Charts Row 2 */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            
            {/* Radar */}
            <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-5 flex flex-col items-center">
              <h3 className="font-space font-semibold text-white mb-2 self-start w-full">Engineering Competency Map</h3>
              <div className="h-64 w-full max-w-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                    <PolarGrid stroke="#374151" />
                    <PolarAngleAxis dataKey="domain" tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="User" dataKey="user" stroke="#F97316" fill="#F97316" fillOpacity={0.3} />
                    <Radar name="Domain Avg" dataKey="avg" stroke="#6B7280" strokeDasharray="3 3" fill="none" />
                    <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '4px', fontSize: '12px' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex gap-4 text-[10px] mt-2">
                <span className="flex items-center gap-1 text-[#F9FAFB]"><span className="w-2 h-2 bg-[#F97316] rounded-sm"></span> You</span>
                <span className="flex items-center gap-1 text-[#9CA3AF]"><span className="w-2 h-2 border border-[#6B7280] rounded-sm border-dashed"></span> Domain Avg</span>
              </div>
            </div>

            {/* Domain Table */}
            <div className="lg:col-span-2 bg-[#111827] border border-[#1F2937] rounded-lg overflow-hidden flex flex-col">
              <div className="p-4 border-b border-[#1F2937]">
                <h3 className="font-space font-semibold text-white">Performance by Domain</h3>
              </div>
              <div className="flex-1 overflow-auto custom-scrollbar">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-[#1a2232] border-b border-[#1F2937] text-[#6B7280] font-mono text-[11px] uppercase">
                    <tr>
                      <th className="px-4 py-3 font-medium">Domain</th>
                      <th className="px-4 py-3 font-medium">Attempts</th>
                      <th className="px-4 py-3 font-medium">Best</th>
                      <th className="px-4 py-3 font-medium">Avg</th>
                      <th className="px-4 py-3 font-medium">Best SF</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F2937]">
                    {mockDomains.map((domain, i) => (
                      <tr key={i} className="hover:bg-[#1F2937]/30 transition-colors group">
                        <td className="px-4 py-3 text-white text-xs flex items-center gap-2">
                          <span className="text-lg">{domain.icon}</span> {domain.name}
                        </td>
                        <td className="px-4 py-3 font-mono text-[#9CA3AF] text-xs">{domain.attempts}</td>
                        <td className="px-4 py-3 font-mono text-[#22C55E] text-xs">{domain.best}/100</td>
                        <td className="px-4 py-3 font-mono text-[#9CA3AF] text-xs">{domain.avg}/100</td>
                        <td className="px-4 py-3 font-mono text-[#60A5FA] text-xs">{domain.bestSf || '—'}</td>
                        <td className="px-4 py-3">
                          {domain.status === 'Verified' && <span className="text-xs text-[#22C55E]">✅ Verified</span>}
                          {domain.status === 'Progress' && <span className="text-xs text-[#FBBF24]">⚠️ Progress</span>}
                          {domain.status === 'Started' && <span className="text-xs text-[#60A5FA]">⭕ Started</span>}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Link href="/challenges" className="text-xs text-[#F97316] hover:text-[#EA6C0A] hover:underline font-medium">
                            {domain.status === 'Verified' ? '[Advanced]' : domain.status === 'Progress' ? '[Continue]' : '[Start]'}
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* Bottom Section */}
          <div className="grid lg:grid-cols-3 gap-6 mb-12">
            
            {/* Credential Wall */}
            <div className="lg:col-span-2">
              <h2 className="font-space font-bold text-xl text-white mb-4">NFT Credential Wall</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {mockBadges.map((badge, i) => (
                  <div key={i} className="bg-[#111827] border border-[#1F2937] rounded-lg p-5 hover:border-[#F97316] hover:shadow-[0_0_20px_rgba(249,115,22,0.15)] transition-all group flex flex-col justify-between">
                    <div>
                      <div className="text-3xl mb-3 text-center">{badge.icon}</div>
                      <h4 className="font-space font-semibold text-white text-center mb-4">{badge.title}</h4>
                      <div className="space-y-1 text-xs text-[#9CA3AF] font-mono border-t border-[#1F2937] pt-4 mb-4">
                        <div className="flex justify-between"><span>Best Score:</span> <span className="text-white">{badge.score}/100</span></div>
                        <div className="flex justify-between"><span>Level:</span> <span className="text-white">{badge.level}</span></div>
                        {badge.sf && <div className="flex justify-between"><span>Avg SF:</span> <span className="text-[#60A5FA]">{badge.sf}x</span></div>}
                        <div className="flex justify-between"><span>Issued:</span> <span className="text-white">{badge.date}</span></div>
                        <div className="flex justify-between"><span>Network:</span> <span className="text-[#A78BFA]">Polygon PoS</span></div>
                        <div className="flex justify-between"><span>Token:</span> <span className="text-[#6B7280]">{badge.token}</span></div>
                      </div>
                    </div>
                    <div className="flex gap-2 border-t border-[#1F2937] pt-3">
                      <button className="flex-1 h-8 bg-[#1F2937] hover:bg-[#374151] text-white text-xs font-medium rounded flex items-center justify-center gap-1.5 transition-colors">
                        <ExternalLink className="w-3 h-3" /> View on Chain
                      </button>
                      <button className="flex-1 h-8 bg-[#1F2937] hover:bg-[#374151] text-white text-xs font-medium rounded flex items-center justify-center gap-1.5 transition-colors">
                        <Share2 className="w-3 h-3" /> Share
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Credential Shield & Verification */}
            <div className="flex flex-col gap-6">
              
              {/* Shield Panel */}
              <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-5">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-5 h-5 text-[#22C55E]" />
                  <h3 className="font-space font-semibold text-white">Credential Shield</h3>
                </div>
                <p className="text-xs text-[#9CA3AF] mb-4 leading-relaxed">
                  Every credential is verified by the Computational Informatics Engine — mesh quality checked, convergence confirmed, boundary conditions validated. No human bias.
                </p>
                <div className="bg-[#14532D]/20 border border-[#166534] rounded p-2 mb-4 flex items-center gap-2 text-[10px] font-mono text-[#22C55E]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]"></span>
                  All 8 credentials VERIFIED · Last audit: 2h ago
                </div>
                <div className="space-y-3 text-xs text-[#9CA3AF]">
                  <div className="flex gap-3 items-start">
                    <span className="text-lg leading-none">🔐</span>
                    <div>
                      <div className="text-white font-medium mb-0.5">Cryptographic Integrity</div>
                      <div className="text-[10px]">8/8 credentials valid on Polygon</div>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <span className="text-lg leading-none">🤖</span>
                    <div>
                      <div className="text-white font-medium mb-0.5">CIE Simulation Verified</div>
                      <div className="text-[10px]">8/8 auto-graded by analysis engine</div>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <span className="text-lg leading-none">⛓️</span>
                    <div>
                      <div className="text-white font-medium mb-0.5">On-Chain Provenance</div>
                      <div className="text-[10px]">8/8 minted with tamper-proof hash</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Employer Panel */}
              <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-5">
                <h3 className="font-space font-semibold text-white mb-3">Employer Access</h3>
                <div className="bg-[#0A0F1E] border border-[#374151] rounded p-2 mb-3 flex items-center justify-between text-xs font-mono text-[#60A5FA] truncate">
                  <span>talent-forge.io/verify/{mockUser.username}</span>
                </div>
                <div className="flex gap-2 mb-5">
                  <button className="flex-1 h-8 bg-[#1F2937] hover:bg-[#374151] text-white text-xs font-medium rounded transition-colors">Copy Link</button>
                  <button className="flex-1 h-8 bg-[#1F2937] hover:bg-[#374151] text-white text-xs font-medium rounded flex items-center justify-center gap-1.5 transition-colors"><QrCode className="w-3 h-3"/> QR Code</button>
                </div>
                <h4 className="text-xs font-medium text-white mb-2 uppercase tracking-wider">Recent Verifications</h4>
                <div className="space-y-2 text-xs text-[#9CA3AF]">
                  <div className="flex items-center gap-2">
                    <Eye className="w-3.5 h-3.5 text-[#6B7280]"/>
                    <span className="flex-1 truncate">Tata Motors R&D viewed your FEA profile</span>
                    <span className="text-[10px] font-mono">4h ago</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]"/>
                    <span className="flex-1 truncate text-white">Mahindra Engineering verified Structural badge</span>
                    <span className="text-[10px] font-mono">1d ago</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="w-3.5 h-3.5 text-[#6B7280]"/>
                    <span className="flex-1 truncate">L&T Heavy Engineering viewed your portfolio</span>
                    <span className="text-[10px] font-mono">2d ago</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </main>
    </div>
  );
}