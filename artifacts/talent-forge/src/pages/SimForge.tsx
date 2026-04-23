import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { Link } from "wouter";
import { mockRecentSimulations } from "@/data/mockData";
import { Cpu, Play, Search, Filter } from "lucide-react";
import { useState } from "react";

export default function SimForge() {
  const [filter, setFilter] = useState("All");
  
  const filteredSims = mockRecentSimulations.filter(sim => {
    if (filter === "All") return true;
    if (filter === "Running") return sim.status === "RUNNING" || sim.status === "MESHING";
    return sim.status === filter.toUpperCase();
  });

  return (
    <div className="min-h-screen bg-[#0A0F1E] font-sans">
      <Navbar />
      <Sidebar />
      <main className="md:ml-[248px] mt-16 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-space font-bold text-[28px] text-white mb-1">SimForge — Analysis Pipeline</h1>
              <p className="text-[#9CA3AF] text-sm">Every simulation is a deployment. Watch your analysis build.</p>
            </div>
            <button className="h-10 px-4 bg-[#F97316] hover:bg-[#EA6C0A] text-white font-bold rounded-md flex items-center justify-center gap-2 transition-all hover:shadow-[0_4px_12px_rgba(249,115,22,0.4)] text-sm">
              <Play className="w-4 h-4 fill-current" /> Run New Analysis
            </button>
          </div>

          {/* Pipeline Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Runs", value: "63" },
              { label: "Pass Rate", value: "76%" },
              { label: "Avg Score", value: "81/100" },
              { label: "Avg SF", value: "2.7x" }
            ].map((stat, i) => (
              <div key={i} className="bg-[#111827] border border-[#1F2937] rounded-lg p-4 flex flex-col items-center justify-center text-center">
                <span className="text-[#9CA3AF] text-xs font-medium mb-1">{stat.label}</span>
                <span className="font-space font-bold text-2xl text-white">{stat.value}</span>
              </div>
            ))}
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
            <div className="flex bg-[#111827] border border-[#1F2937] rounded-md overflow-hidden text-sm">
              {["All", "Safe", "Critical", "Warning", "Running"].map(f => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 font-medium transition-colors ${filter === f ? 'bg-[#1F2937] text-white' : 'text-[#9CA3AF] hover:text-white hover:bg-[#1F2937]/50'}`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]"/>
              <input type="text" placeholder="Search deployments..." className="w-full h-9 bg-[#111827] border border-[#374151] rounded-md pl-9 pr-4 text-sm text-white focus:outline-none focus:border-[#60A5FA]" />
            </div>
          </div>

          {/* Deployment History Table */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-lg overflow-hidden">
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-[#1a2232] border-b border-[#1F2937] text-[#6B7280] font-mono text-[11px] uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Project</th>
                    <th className="px-4 py-3 font-medium">Type</th>
                    <th className="px-4 py-3 font-medium">Score</th>
                    <th className="px-4 py-3 font-medium">Safety Factor</th>
                    <th className="px-4 py-3 font-medium">Duration</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F2937]">
                  {filteredSims.map((sim, i) => (
                    <tr key={i} className="hover:bg-[#1F2937]/30 transition-colors group">
                      <td className="px-4 py-3">
                        {sim.status === 'SAFE' && <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#14532D] text-[#22C55E] border border-[#166534]">● SAFE</span>}
                        {sim.status === 'CRITICAL' && <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#450A0A] text-[#EF4444] border border-[#7F1D1D]">● CRITICAL</span>}
                        {sim.status === 'FAILED' && <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#450A0A] text-[#EF4444] border border-[#991B1B]">● FAILED</span>}
                        {sim.status === 'WARN' && <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#451A03] text-[#FBBF24] border border-[#78350F]">● WARN</span>}
                        {sim.status === 'RUNNING' && <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-[#1C1917] text-[#FBBF24] border border-[#78350F]">● RUNNING</span>}
                      </td>
                      <td className="px-4 py-3 font-mono text-[#F9FAFB] text-xs">
                        <div className="flex flex-col">
                          <span>{sim.project}</span>
                          <span className="text-[#6B7280]">#{sim.id}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#9CA3AF] text-xs">
                        <span className="flex items-center gap-1"><Cpu className="w-3 h-3"/> {sim.type}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`font-mono text-xs ${sim.score >= 80 ? 'text-[#22C55E]' : sim.score >= 60 ? 'text-[#FBBF24]' : 'text-[#EF4444]'}`}>
                          {sim.score}/100
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-[#60A5FA]">
                        {sim.sf ? `SF: ${sim.sf}` : sim.detail}
                      </td>
                      <td className="px-4 py-3 text-[#9CA3AF] text-xs font-mono">{sim.duration}</td>
                      <td className="px-4 py-3 text-[#9CA3AF] text-xs font-mono">{sim.date}</td>
                      <td className="px-4 py-3 text-right">
                        <Link href={`/simforge/${sim.id}`} className="text-xs text-[#9CA3AF] hover:text-[#F97316] border border-[#374151] rounded px-3 py-1.5 bg-transparent group-hover:border-[#F97316] transition-colors font-medium">
                          {sim.status === 'CRITICAL' || sim.status === 'FAILED' ? 'Debug' : 'Inspect'}
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {filteredSims.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-[#9CA3AF]">
                        No deployments match the current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
