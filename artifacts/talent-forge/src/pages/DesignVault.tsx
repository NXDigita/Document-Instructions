import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { mockUser, mockRecentSimulations } from "@/data/mockData";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { GitBranch, Star, Search, Folder, File, Clock, Download, Share2, Plus, GitCommit, Globe, Cpu } from "lucide-react";

export default function DesignVault() {
  const params = useParams();
  const projectId = params.projectId;

  const isDetail = !!projectId;

  if (isDetail) {
    return (
      <div className="min-h-screen bg-[#0A0F1E] font-sans">
        <Navbar />
        <Sidebar />
        <main className="md:ml-[248px] mt-16 p-4 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {/* Repo Header */}
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2 text-xl font-space">
                  <GitBranch className="text-[#9CA3AF] w-6 h-6" />
                  <span className="text-[#60A5FA]">{mockUser.username}</span>
                  <span className="text-[#9CA3AF]">/</span>
                  <span className="text-white font-bold">{projectId}</span>
                  <span className="text-[10px] font-mono border border-[#374151] rounded px-1.5 py-0.5 text-[#9CA3AF] ml-2">Public</span>
                </div>
                <div className="flex gap-2">
                  <button className="h-8 px-3 border border-[#374151] hover:border-[#60A5FA] hover:text-[#60A5FA] text-[#9CA3AF] text-xs font-medium rounded-md flex items-center gap-2 transition-colors">
                    <Star className="w-3 h-3" /> Star 18
                  </button>
                  <button className="h-8 px-3 border border-[#374151] hover:border-[#60A5FA] hover:text-[#60A5FA] text-[#9CA3AF] text-xs font-medium rounded-md flex items-center gap-2 transition-colors">
                    <GitBranch className="w-3 h-3" /> Fork 5
                  </button>
                  <button className="h-8 px-3 border border-[#374151] hover:border-[#60A5FA] hover:text-[#60A5FA] text-[#9CA3AF] text-xs font-medium rounded-md flex items-center gap-2 transition-colors">
                    <Share2 className="w-3 h-3" /> Share
                  </button>
                  <button className="h-8 px-3 bg-[#F97316] hover:bg-[#EA6C0A] text-white text-xs font-medium rounded-md flex items-center gap-2 transition-colors shadow-[0_2px_8px_rgba(249,115,22,0.2)]">
                    <Cpu className="w-3 h-3" /> New Analysis
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-[#1F2937] text-sm">
                <button className="px-4 py-2 text-[#F97316] border-b-2 border-[#F97316] font-medium flex items-center gap-2"><Folder className="w-4 h-4"/> Files</button>
                <button className="px-4 py-2 text-[#9CA3AF] hover:text-white transition-colors flex items-center gap-2"><Cpu className="w-4 h-4"/> Simulations</button>
                <button className="px-4 py-2 text-[#9CA3AF] hover:text-white transition-colors flex items-center gap-2"><GitCommit className="w-4 h-4"/> Commits</button>
                <button className="px-4 py-2 text-[#9CA3AF] hover:text-white transition-colors flex items-center gap-2"><Star className="w-4 h-4"/> Score Report</button>
              </div>
            </div>

            {/* Branch Selector */}
            <div className="flex items-center gap-4 mb-4">
              <button className="bg-[#111827] border border-[#374151] rounded px-3 py-1.5 text-sm text-white flex items-center gap-2 font-mono">
                <GitBranch className="w-4 h-4 text-[#9CA3AF]" /> main <span className="text-[10px]">▼</span>
              </button>
              <span className="text-[#9CA3AF] text-sm font-mono flex gap-3">
                <span><strong className="text-white">3</strong> branches</span>
                <span><strong className="text-white">11</strong> commits</span>
              </span>
            </div>

            {/* Split Panel */}
            <div className="flex flex-col lg:flex-row gap-6">
              {/* File Tree */}
              <div className="w-full lg:w-64 bg-[#111827] border border-[#1F2937] rounded-lg overflow-hidden flex-shrink-0">
                <div className="p-3 border-b border-[#1F2937] bg-[#1a2232] font-mono text-xs text-white flex items-center gap-2">
                  <Folder className="w-4 h-4 text-[#60A5FA]"/> {projectId}
                </div>
                <div className="p-2 font-mono text-xs text-[#9CA3AF] leading-relaxed">
                  <div className="flex items-center gap-2 p-1 hover:bg-[#1F2937] rounded cursor-pointer text-white"><File className="w-3 h-3 text-[#9CA3AF]"/> README.md</div>
                  <div className="flex items-center gap-2 p-1 hover:bg-[#1F2937] rounded cursor-pointer"><Folder className="w-3 h-3 text-[#60A5FA]"/> cad-files/</div>
                  <div className="pl-5 flex items-center gap-2 p-1 hover:bg-[#1F2937] rounded cursor-pointer">⚙️ gear_pinion.step</div>
                  <div className="pl-5 flex items-center gap-2 p-1 hover:bg-[#1F2937] rounded cursor-pointer">⚙️ gear_wheel.step</div>
                  <div className="pl-5 flex items-center gap-2 p-1 hover:bg-[#1F2937] rounded cursor-pointer">⚙️ assembly_v3.step</div>
                  <div className="flex items-center gap-2 p-1 hover:bg-[#1F2937] rounded cursor-pointer"><Folder className="w-3 h-3 text-[#60A5FA]"/> drawings/</div>
                  <div className="flex items-center gap-2 p-1 hover:bg-[#1F2937] rounded cursor-pointer"><Folder className="w-3 h-3 text-[#60A5FA]"/> materials/</div>
                  <div className="pl-5 flex items-center gap-2 p-1 hover:bg-[#1F2937] rounded cursor-pointer text-white">📋 AISI1045_props.json</div>
                  <div className="flex items-center gap-2 p-1 hover:bg-[#1F2937] rounded cursor-pointer"><Folder className="w-3 h-3 text-[#60A5FA]"/> simulations/</div>
                  <div className="flex items-center gap-2 p-1 hover:bg-[#1F2937] rounded cursor-pointer"><Folder className="w-3 h-3 text-[#60A5FA]"/> results/</div>
                </div>
              </div>

              {/* Viewer */}
              <div className="flex-1 bg-[#111827] border border-[#1F2937] rounded-lg overflow-hidden flex flex-col">
                <div className="p-3 border-b border-[#1F2937] bg-[#1a2232] flex justify-between items-center">
                  <span className="font-mono text-xs text-white flex items-center gap-2"><File className="w-4 h-4 text-[#9CA3AF]"/> materials / AISI1045_props.json</span>
                  <div className="flex gap-2">
                    <button className="text-[#9CA3AF] hover:text-white"><Download className="w-4 h-4"/></button>
                  </div>
                </div>
                <div className="p-6 bg-[#0A0F1E] flex-1">
                  <h3 className="font-space text-lg text-white mb-4">Material Properties: AISI 1045 Steel</h3>
                  <div className="border border-[#1F2937] rounded-md overflow-hidden">
                    <table className="w-full text-sm text-left font-mono">
                      <thead className="bg-[#1F2937] text-[#9CA3AF] text-xs uppercase">
                        <tr>
                          <th className="px-4 py-2 font-medium">Property</th>
                          <th className="px-4 py-2 font-medium">Value</th>
                          <th className="px-4 py-2 font-medium">Unit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1F2937] text-white bg-[#111827]">
                        <tr><td className="px-4 py-2 text-[#9CA3AF]">Young's Modulus</td><td className="px-4 py-2 text-[#60A5FA]">205</td><td className="px-4 py-2 text-[#FBBF24]">GPa</td></tr>
                        <tr><td className="px-4 py-2 text-[#9CA3AF]">Poisson's Ratio</td><td className="px-4 py-2 text-[#60A5FA]">0.29</td><td className="px-4 py-2 text-[#FBBF24]">—</td></tr>
                        <tr><td className="px-4 py-2 text-[#9CA3AF]">Yield Strength</td><td className="px-4 py-2 text-[#60A5FA]">530</td><td className="px-4 py-2 text-[#FBBF24]">MPa</td></tr>
                        <tr><td className="px-4 py-2 text-[#9CA3AF]">Ultimate Strength</td><td className="px-4 py-2 text-[#60A5FA]">625</td><td className="px-4 py-2 text-[#FBBF24]">MPa</td></tr>
                        <tr><td className="px-4 py-2 text-[#9CA3AF]">Density</td><td className="px-4 py-2 text-[#60A5FA]">7,850</td><td className="px-4 py-2 text-[#FBBF24]">kg/m³</td></tr>
                        <tr><td className="px-4 py-2 text-[#9CA3AF]">Thermal Conduct.</td><td className="px-4 py-2 text-[#60A5FA]">49.8</td><td className="px-4 py-2 text-[#FBBF24]">W/(m·K)</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Commit History */}
            <div className="mt-8">
              <h3 className="font-space font-semibold text-white mb-4">Recent Commits</h3>
              <div className="space-y-3 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#1F2937] before:to-transparent">
                {[
                  { msg: "Refined mesh in root fillet zone — SF improved 2.1→2.84", hash: "a3f9c1", time: "1d ago" },
                  { msg: "Updated material: Upgraded 1020→1045 steel for better yield", hash: "b7e2d4", time: "3d ago" },
                  { msg: "Fixed assembly constraint — pinion misalignment corrected", hash: "c1a8f7", time: "5d ago" },
                  { msg: "Initial CAD upload: spur gear pair 4-stage", hash: "d4b9c2", time: "1wk ago" }
                ].map((commit, i) => (
                  <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#0A0F1E] bg-[#111827] text-[#60A5FA] shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 group-hover:bg-[#F97316] group-hover:text-white transition-colors z-10">
                      <GitCommit className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-[#111827] border border-[#1F2937] p-4 rounded-lg shadow group-hover:border-[#F97316] transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs bg-[#1A2232] text-[#F97316] px-2 py-0.5 rounded">[{commit.hash}]</span>
                        <span className="text-xs text-[#9CA3AF] font-mono flex items-center gap-1"><Clock className="w-3 h-3"/> {commit.time}</span>
                      </div>
                      <p className="text-sm text-white">{commit.msg}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>
      </div>
    );
  }

  // --- Overview Mode (Github style profile) ---
  // Generate Pure SVG Rects for Heatmap
  const weeks = 52;
  const days = 7;
  const heatmapBoxes = [];
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < days; d++) {
      // Random intensity for mock
      const intensity = Math.random();
      let color = "#111827"; // empty
      if (intensity > 0.9) color = "#EA6C0A";
      else if (intensity > 0.7) color = "#F97316";
      else if (intensity > 0.4) color = "rgba(249,115,22,0.4)";
      else if (intensity > 0.2) color = "rgba(249,115,22,0.2)";

      heatmapBoxes.push(
        <rect 
          key={`${w}-${d}`}
          x={w * 14} 
          y={d * 14} 
          width="10" 
          height="10" 
          rx="2" 
          fill={color} 
          className="hover:stroke-[#60A5FA] hover:stroke-2 transition-all cursor-pointer"
        >
          <title>{Math.floor(intensity * 10)} contributions on roughly this day</title>
        </rect>
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0F1E] font-sans">
      <Navbar />
      <Sidebar />
      <main className="md:ml-[248px] mt-16 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
          
          {/* Profile Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="mb-4">
              <div className="w-full aspect-square rounded-full border-2 border-[#374151] overflow-hidden mb-4 bg-[#111827] flex items-center justify-center">
                <span className="text-6xl text-[#9CA3AF] font-bold font-space">{mockUser.avatar}</span>
              </div>
              <h1 className="font-space font-bold text-2xl text-white leading-tight">{mockUser.name}</h1>
              <h2 className="text-[#9CA3AF] font-mono text-sm">{mockUser.username}</h2>
            </div>
            
            <button className="w-full h-8 bg-[#111827] border border-[#374151] hover:border-[#F97316] text-white text-sm rounded mb-6 transition-colors">
              Edit Profile
            </button>

            <div className="flex items-center gap-4 text-sm text-[#9CA3AF] mb-6">
              <div className="flex items-center gap-1 hover:text-white cursor-pointer"><Star className="w-4 h-4"/> 142</div>
              <div className="flex items-center gap-1 hover:text-white cursor-pointer"><GitBranch className="w-4 h-4"/> 38</div>
            </div>

            <div className="space-y-2 text-sm text-[#9CA3AF]">
              <div className="flex items-center gap-2"><Globe className="w-4 h-4"/> India</div>
              <div className="flex items-center gap-2"><Cpu className="w-4 h-4"/> TFES: {mockUser.tfesScore}/100</div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Tabs */}
            <div className="flex border-b border-[#1F2937] mb-6 text-sm">
              <button className="px-4 py-2 text-[#9CA3AF] hover:text-white transition-colors flex items-center gap-2">Overview</button>
              <button className="px-4 py-2 text-[#F97316] border-b-2 border-[#F97316] font-medium flex items-center gap-2">Repositories <span className="bg-[#1F2937] text-white text-xs px-1.5 rounded-full">14</span></button>
              <button className="px-4 py-2 text-[#9CA3AF] hover:text-white transition-colors flex items-center gap-2">Projects</button>
            </div>

            {/* Pinned Repos */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-space text-white">Pinned Designs</h2>
                <button className="text-xs text-[#60A5FA] hover:underline">Customize pins</button>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: "spur-gear-assembly", desc: "4-stage planetary gear reduction simulation", tag: "FEA Structural", score: 89 },
                  { name: "pipe-bend-flow", desc: "Internal CFD analysis of 90-degree elbow", tag: "CFD Flow", score: 74 },
                  { name: "cooling-fin-array", desc: "Thermal dissipation study for ECU heat sink", tag: "Thermal FEA", score: 87 },
                  { name: "bracket-mount-v1", desc: "Topology optimized bracket for aerospace app", tag: "CAD Modelling", score: 91 }
                ].map(repo => (
                  <div key={repo.name} className="bg-[#111827] border border-[#1F2937] rounded-lg p-4 hover:border-[#F97316] hover:shadow-[0_0_20px_rgba(249,115,22,0.1)] transition-all flex flex-col h-[140px]">
                    <div className="flex justify-between items-start mb-2">
                      <Link href={`/designvault/${repo.name}`} className="font-space font-semibold text-[#60A5FA] hover:underline flex items-center gap-2">
                        📐 {repo.name}
                      </Link>
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${repo.score >= 80 ? 'border-[#22C55E] text-[#22C55E] bg-[#14532D]/30' : 'border-[#FBBF24] text-[#FBBF24] bg-[#451A03]/30'}`}>
                        {repo.score}/100
                      </span>
                    </div>
                    <p className="text-xs text-[#9CA3AF] mb-4 flex-1 line-clamp-2 leading-relaxed">{repo.desc}</p>
                    <div className="flex items-center gap-4 text-xs font-mono text-[#6B7280]">
                      <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#F97316]"></span> {repo.tag}</span>
                      <span className="flex items-center gap-1 hover:text-[#60A5FA] cursor-pointer"><Star className="w-3 h-3"/> 18</span>
                      <span className="flex items-center gap-1 hover:text-[#60A5FA] cursor-pointer"><GitBranch className="w-3 h-3"/> 5</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Heatmap */}
            <div className="mb-8">
              <h2 className="font-space text-white mb-4">632 engineering commits in the last year</h2>
              <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-6 overflow-x-auto custom-scrollbar">
                <svg width={weeks * 14} height={days * 14} className="min-w-max">
                  {heatmapBoxes}
                </svg>
                <div className="flex justify-between items-center mt-4 text-xs text-[#9CA3AF]">
                  <span>Learn how we count engineering commits</span>
                  <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#111827] border border-[#374151]"></div>
                    <div className="w-2.5 h-2.5 rounded-sm bg-[rgba(249,115,22,0.2)] border border-[#F97316]/20"></div>
                    <div className="w-2.5 h-2.5 rounded-sm bg-[rgba(249,115,22,0.4)] border border-[#F97316]/40"></div>
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#F97316]"></div>
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#EA6C0A]"></div>
                    <span>More</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Repositories List */}
            <div>
              <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]"/>
                  <input type="text" placeholder="Find a repository..." className="w-full h-9 bg-[#111827] border border-[#374151] rounded-md pl-9 pr-4 text-sm text-white focus:outline-none focus:border-[#60A5FA]" />
                </div>
                <div className="flex gap-2">
                  <select className="h-9 bg-[#111827] border border-[#374151] rounded-md px-3 text-sm text-white focus:outline-none">
                    <option>Type: All</option>
                  </select>
                  <select className="h-9 bg-[#111827] border border-[#374151] rounded-md px-3 text-sm text-white focus:outline-none">
                    <option>Sort: Recent</option>
                  </select>
                  <button className="h-9 px-4 bg-[#22C55E] hover:bg-[#16A34A] text-white font-medium rounded-md flex items-center gap-2 transition-colors">
                    <Folder className="w-4 h-4" /> New
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#1F2937]">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <Link href={`/designvault/repo-${i}`} className="font-space font-semibold text-[#60A5FA] text-lg hover:underline">
                          📐 project-design-v{i+2}
                        </Link>
                        <span className="text-[10px] font-mono border border-[#374151] rounded px-1.5 py-0.5 text-[#9CA3AF]">Public</span>
                      </div>
                      <p className="text-sm text-[#9CA3AF] mb-3">Mechanical assembly iterations for the suspension mount.</p>
                      <div className="flex items-center gap-4 text-xs font-mono text-[#6B7280]">
                        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#60A5FA]"></span> CAD Modelling</span>
                        <span className="flex items-center gap-1 hover:text-[#60A5FA] cursor-pointer"><Star className="w-3 h-3"/> {12 + i*3}</span>
                        <span className="flex items-center gap-1 hover:text-[#60A5FA] cursor-pointer"><GitBranch className="w-3 h-3"/> {2 + i}</span>
                        <span>Updated {i*2 + 1} days ago</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="h-8 px-3 bg-[#111827] border border-[#374151] hover:border-[#60A5FA] text-[#9CA3AF] hover:text-[#60A5FA] font-medium rounded-md flex items-center gap-2 transition-colors text-xs">
                        <Star className="w-3 h-3"/> Star
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}