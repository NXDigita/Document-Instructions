import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { mockLeaderboard } from "@/data/mockData";
import { Link } from "wouter";
import { Trophy, TrendingUp, TrendingDown, Minus, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Leaderboard() {
  const top3 = mockLeaderboard.slice(0, 3);
  const rest = mockLeaderboard.slice(3);

  return (
    <div className="min-h-screen bg-[#0A0F1E] font-sans">
      <Navbar />
      <Sidebar />
      <main className="md:ml-[248px] mt-16 p-4 lg:p-8">
        <div className="max-w-5xl mx-auto">
          
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-space font-bold text-[28px] text-white mb-1">Global Rankings</h1>
              <p className="text-[#9CA3AF] text-sm">See how your engineering skills stack up against the world.</p>
            </div>
            
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]"/>
              <input type="text" placeholder="Search engineers..." className="w-full h-[36px] bg-[#111827] border border-[#374151] rounded-md pl-9 pr-4 text-sm text-white focus:outline-none focus:border-[#60A5FA]" />
            </div>
          </div>

          <div className="flex border-b border-[#1F2937] mb-8 text-sm overflow-x-auto custom-scrollbar">
            {["Global Overall", "FEA Structural", "CFD Flow", "CAD Modelling", "University League"].map((tab, i) => (
              <button 
                key={tab}
                className={`px-4 py-2 whitespace-nowrap transition-colors flex items-center gap-2 ${i === 0 ? 'text-[#F97316] border-b-2 border-[#F97316] font-medium' : 'text-[#9CA3AF] hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Top 3 Podium */}
          <div className="flex flex-col md:flex-row items-end justify-center gap-4 md:gap-6 mb-12 mt-8">
            
            {/* Rank 2 */}
            <div className="order-2 md:order-1 flex flex-col items-center w-full md:w-48">
              <div className="flex flex-col items-center mb-4">
                <div className="relative">
                  <Avatar className="w-16 h-16 border-4 border-[#1F2937] bg-[#111827]">
                    <AvatarFallback className="text-xl font-space font-bold text-white bg-[#111827]">DK</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-[#C0C0C0] text-black rounded-full flex items-center justify-center font-bold text-xs shadow-lg">2</div>
                </div>
                <h3 className="text-white font-space font-bold mt-3 text-center">{top3[1].name}</h3>
                <p className="text-[#9CA3AF] text-xs font-mono">{top3[1].xp.toLocaleString()} XP</p>
              </div>
              <div className="w-full h-32 bg-gradient-to-t from-[#1F2937] to-[#111827] border border-[#374151] rounded-t-lg flex items-start justify-center pt-4">
                <span className="text-3xl">🥈</span>
              </div>
            </div>

            {/* Rank 1 */}
            <div className="order-1 md:order-2 flex flex-col items-center w-full md:w-56 -mt-8 md:mt-0">
              <div className="flex flex-col items-center mb-4">
                <div className="relative">
                  <Avatar className="w-24 h-24 border-4 border-[#FBBF24] bg-[#111827] shadow-[0_0_20px_rgba(251,191,36,0.3)]">
                    <AvatarFallback className="text-3xl font-space font-bold text-white bg-[#111827]">RM</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#FBBF24] text-black rounded-full flex items-center justify-center font-bold text-sm shadow-lg border-2 border-[#0A0F1E]">1</div>
                </div>
                <h3 className="text-white font-space font-bold text-lg mt-4 text-center">{top3[0].name}</h3>
                <p className="text-[#FBBF24] text-sm font-mono font-bold">{top3[0].xp.toLocaleString()} XP</p>
                <div className="mt-2 flex gap-1">
                  {['⚙️','🌊','📐'].map((i,k) => <span key={k} className="text-xs">{i}</span>)}
                </div>
              </div>
              <div className="w-full h-40 bg-gradient-to-t from-[#F97316]/20 to-[#111827] border border-[#F97316]/50 rounded-t-lg flex items-start justify-center pt-4 shadow-[inset_0_4px_20px_rgba(249,115,22,0.2)]">
                <span className="text-4xl">🥇</span>
              </div>
            </div>

            {/* Rank 3 */}
            <div className="order-3 flex flex-col items-center w-full md:w-48">
              <div className="flex flex-col items-center mb-4">
                <div className="relative">
                  <Avatar className="w-16 h-16 border-4 border-[#1F2937] bg-[#111827]">
                    <AvatarFallback className="text-xl font-space font-bold text-white bg-[#111827]">AT</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-[#CD7F32] text-white rounded-full flex items-center justify-center font-bold text-xs shadow-lg">3</div>
                </div>
                <h3 className="text-white font-space font-bold mt-3 text-center">{top3[2].name}</h3>
                <p className="text-[#9CA3AF] text-xs font-mono">{top3[2].xp.toLocaleString()} XP</p>
              </div>
              <div className="w-full h-24 bg-gradient-to-t from-[#1F2937] to-[#111827] border border-[#374151] rounded-t-lg flex items-start justify-center pt-3">
                <span className="text-3xl">🥉</span>
              </div>
            </div>

          </div>

          {/* Leaderboard Table */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-lg overflow-hidden">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#1a2232] border-b border-[#1F2937] text-[#6B7280] font-mono text-[11px] uppercase">
                <tr>
                  <th className="px-6 py-4 font-medium w-16 text-center">Rank</th>
                  <th className="px-6 py-4 font-medium">Engineer</th>
                  <th className="px-6 py-4 font-medium text-right">TFES Score</th>
                  <th className="px-6 py-4 font-medium text-right">Total XP</th>
                  <th className="px-6 py-4 font-medium text-center">Trend</th>
                  <th className="px-6 py-4 font-medium">Top Badge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F2937]">
                {[...rest, ...rest].map((user, index) => {
                  const rank = index + 4;
                  const isCurrent = user.isCurrentUser;
                  
                  return (
                    <tr key={index} className={`transition-colors ${isCurrent ? 'bg-[#F97316]/10 hover:bg-[#F97316]/20' : 'hover:bg-[#1F2937]/30'}`}>
                      <td className="px-6 py-4 font-mono text-[#9CA3AF] text-center font-bold">{rank}</td>
                      <td className="px-6 py-4">
                        <Link href={`/portfolio/user`} className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
                          <Avatar className="w-8 h-8 border border-[#374151] bg-[#0A0F1E]">
                            <AvatarFallback className="text-xs text-white bg-[#0A0F1E]">{user.name.substring(0,2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className={`font-space font-semibold ${isCurrent ? 'text-[#F97316]' : 'text-white'}`}>
                              {user.name} {isCurrent && "(You)"}
                            </div>
                          </div>
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono ${rank < 10 ? 'bg-[#14532D]/30 text-[#22C55E] border border-[#166534]' : 'bg-[#111827] text-[#9CA3AF] border border-[#374151]'}`}>
                          {Math.floor(80 + (20/rank))}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono text-[#F9FAFB] text-right font-medium">
                        {user.xp.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {user.trend === 'up' && <TrendingUp className="w-4 h-4 text-[#22C55E] inline-block" />}
                        {user.trend === 'down' && <TrendingDown className="w-4 h-4 text-[#EF4444] inline-block" />}
                        {user.trend === 'same' && <Minus className="w-4 h-4 text-[#9CA3AF] inline-block" />}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1 text-xs text-[#9CA3AF]">
                          <span className="text-sm">⚙️</span> Structural Expert
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            
            <div className="p-4 border-t border-[#1F2937] text-center">
              <button className="text-xs text-[#60A5FA] hover:text-white font-medium transition-colors">Load More...</button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}