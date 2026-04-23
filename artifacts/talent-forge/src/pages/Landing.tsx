import { Link } from "wouter";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { GitBranch, Cpu, Globe, ArrowRight, Play, Settings } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { terminalLogText, mockDomains, mockLeaderboard } from "@/data/mockData";

export default function Landing() {
  const [logLines, setLogLines] = useState<string[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);
  const fullLog = terminalLogText.split('\n');

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < fullLog.length) {
        setLogLines(prev => [...prev, fullLog[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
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
    <div className="min-h-screen bg-[#0A0F1E] flex flex-col font-sans overflow-x-hidden">
      <Navbar />

      {/* Blueprint Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '30px 30px',
            animation: 'pan-up 60s linear infinite'
          }}
        />
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes pan-up {
            0% { transform: translateY(0); }
            100% { transform: translateY(-100%); }
          }
        `}} />
      </div>

      <main className="flex-1 mt-16 z-10">
        {/* HERO SECTION */}
        <section className="pt-24 pb-16 px-4 lg:px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-12 items-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="text-[#F97316] font-mono text-[12px] uppercase tracking-wider font-semibold">
                ▸ FEA · CFD · CAD · KINEMATICS · MANUFACTURING — SIMULATION ENGINE v2.0
              </span>
            </div>
            <h1 className="font-space font-bold text-5xl md:text-[56px] leading-[1.1] tracking-tight mb-6">
              <span className="text-white block">Your Designs.</span>
              <span className="text-[#F97316] block">Stress-Tested. Verified.</span>
            </h1>
            <p className="text-[#9CA3AF] text-[17px] leading-[1.7] max-w-[560px] mb-10">
              Build CAD models, run FEA stress analyses, simulate fluid dynamics,
              and validate manufacturing feasibility — all inside a browser.
              Every simulation earns a blockchain credential your next employer
              can verify in one click.
            </p>
            <div className="flex flex-col sm:flex-row items-start justify-start gap-4">
              <Link href="/dashboard" className="w-full sm:w-auto h-12 px-8 bg-[#F97316] hover:bg-[#EA6C0A] text-white font-bold rounded-md flex items-center justify-center gap-2 transition-all hover:shadow-[0_4px_12px_rgba(249,115,22,0.4)]">
                <Settings className="w-5 h-5" /> Start Simulating — Free
              </Link>
              <button className="w-full sm:w-auto h-12 px-8 bg-transparent border-2 border-[#60A5FA] text-[#60A5FA] font-medium rounded-md flex items-center justify-center gap-2 transition-colors hover:bg-[#60A5FA]/10">
                <Play className="w-5 h-5" /> Watch a Live FEA Run
              </button>
            </div>
          </motion.div>

          {/* ANIMATED TERMINAL BLOCK */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full text-left"
          >
            <div className="bg-[#050A14] border-l-[3px] border-[#F97316] rounded-r-lg shadow-2xl overflow-hidden flex flex-col border-y border-r border-[#1F2937]">
              <div className="bg-[#111827] px-4 py-2 border-b border-[#1F2937] flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#EF4444]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#FBBF24]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#22C55E]"></div>
                </div>
                <span className="text-[#6B7280] font-mono text-xs ml-2">simforge-runner</span>
              </div>
              <div 
                ref={logContainerRef}
                className="p-4 md:p-6 h-[320px] overflow-y-auto font-mono text-[13px] leading-relaxed text-[#F9FAFB] custom-scrollbar"
              >
                <div className="text-[#60A5FA] mb-4">
                  $ talent-forge simulate --project "spur-gear-assembly" \ <br/>
                  &nbsp;&nbsp;--analysis fea --material "AISI 1045 Steel"
                </div>
                {logLines.map((line, i) => {
                  if (line == null) return null;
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
                {logLines.length < fullLog.length && (
                  <span className="inline-block w-2 h-4 bg-white animate-pulse mt-1 ml-1 align-middle"></span>
                )}
              </div>
            </div>
          </motion.div>
        </section>

        {/* STATS STRIP */}
        <section className="bg-[#111827] border-y border-[#1F2937]">
          <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 divide-x-0 md:divide-x divide-[#1F2937]">
              {[
                { icon: "⚙️", value: "63", label: "Active Simulations" },
                { icon: "🔬", value: "8", label: "Mech Simulation Domains" },
                { icon: "🏆", value: "11,200+", label: "XP Awarded Today" },
                { icon: "🌐", value: "1,800+", label: "Student Portfolios" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className={`flex flex-col items-center text-center ${i > 0 ? "md:border-l border-[#1F2937] md:pl-8" : ""}`}
                >
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="font-space font-bold text-xl text-white">{stat.value}</div>
                  <div className="text-sm text-[#9CA3AF]">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS (3 MODULE CARDS) */}
        <section className="py-20 px-4 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0 }}
              className="bg-[#111827] rounded-lg p-6 border border-[#1F2937] hover:border-[#F97316] hover:shadow-[0_0_20px_rgba(249,115,22,0.15)] transition-all group flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded bg-[#1F2937] flex items-center justify-center mb-6 group-hover:bg-[#F97316]/10 group-hover:text-[#F97316] text-[#60A5FA] transition-colors">
                <GitBranch className="w-6 h-6" />
              </div>
              <h3 className="font-space font-semibold text-xl text-white mb-3">Design Vault</h3>
              <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6 flex-1">
                Commit your CAD files, GD&T drawings, BOM sheets, and material
                specs to your engineering repository. Track every version.
                Fork peer designs. Never lose a design iteration again.
              </p>
              <Link href="/designvault" className="inline-flex items-center text-[#F97316] text-sm font-medium hover:text-[#EA6C0A]">
                Open Design Vault <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="bg-[#111827] rounded-lg p-6 border border-[#1F2937] hover:border-[#F97316] hover:shadow-[0_0_20px_rgba(249,115,22,0.15)] transition-all group flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded bg-[#1F2937] flex items-center justify-center mb-6 group-hover:bg-[#F97316]/10 group-hover:text-[#F97316] text-[#60A5FA] transition-colors">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="font-space font-semibold text-xl text-white mb-3">SimForge</h3>
              <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6 flex-1">
                Run FEA, CFD, kinematic, and manufacturing analyses like a
                CI/CD pipeline. Watch your mesh build, solver converge,
                and stress maps render in real time — stage by stage.
              </p>
              <Link href="/simforge" className="inline-flex items-center text-[#F97316] text-sm font-medium hover:text-[#EA6C0A]">
                Open SimForge <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="bg-[#111827] rounded-lg p-6 border border-[#1F2937] hover:border-[#F97316] hover:shadow-[0_0_20px_rgba(249,115,22,0.15)] transition-all group flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded bg-[#1F2937] flex items-center justify-center mb-6 group-hover:bg-[#F97316]/10 group-hover:text-[#F97316] text-[#60A5FA] transition-colors">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-space font-semibold text-xl text-white mb-3">MechEdge</h3>
              <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6 flex-1">
                Your globally distributed skill profile. Stress scores,
                convergence rates, safety factor histories. Employers verify
                your FEA credentials without an interview. One link. Forever.
              </p>
              <Link href="/mechedge" className="inline-flex items-center text-[#F97316] text-sm font-medium hover:text-[#EA6C0A]">
                Open MechEdge <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* DOMAIN GRID */}
        <section className="py-12 px-4 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center"
          >
            <h2 className="font-space font-bold text-3xl text-white mb-4">Master Every Domain</h2>
            <p className="text-[#9CA3AF] max-w-2xl mx-auto">Tackle challenges across the core disciplines of mechanical engineering.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockDomains.map((domain, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="bg-[#111827] rounded-lg p-5 border border-[#1F2937] flex items-start gap-4"
              >
                <div className="text-2xl mt-1">{domain.icon}</div>
                <div>
                  <h4 className="font-space font-semibold text-white mb-1">{domain.name}</h4>
                  <p className="text-[#9CA3AF] text-xs leading-relaxed mb-3">
                    {i === 0 && "Von Mises stress, displacement, fatigue life, buckling. Auto-meshed models evaluated against industry safety factors."}
                    {i === 1 && "Internal pipe flow, heat exchangers, aerodynamic drag, pressure drop. Velocity profile and turbulence auto-graded."}
                    {i === 2 && "SolidWorks-equivalent part modelling, assembly constraints, GD&T annotation, and engineering drawing validation."}
                    {i === 3 && "Linkage mechanisms, gear trains, cam-follower systems. Velocity, acceleration, and force transmission analysis."}
                    {i === 4 && "CNC machining feasibility, casting defect prediction, weld joint analysis, process cost optimization."}
                    {i === 5 && "Steady-state conduction, convection coefficients, thermal stress coupling, cooling fin design and optimization."}
                  </p>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[#1F2937] text-[#60A5FA]">
                    {domain.attempts * 3} challenges
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* LEADERBOARD TICKER */}
        <section className="border-y border-[#1F2937] bg-[#0A0F1E] overflow-hidden py-3 my-12">
          <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite]">
            {[...mockLeaderboard, ...mockLeaderboard, ...mockLeaderboard].map((entry, i) => (
              <div key={i} className="flex items-center gap-2 mx-8 text-sm font-mono">
                <span className="text-white">{entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : entry.rank === 3 ? '🥉' : '🎯'}</span>
                <span className="text-[#9CA3AF]">{entry.name}</span>
                <span className="text-[#F97316]">— {entry.xp.toLocaleString()} XP</span>
              </div>
            ))}
          </div>
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-33.33%); }
            }
          `}} />
        </section>

        {/* CTA BANNER */}
        <section className="px-4 max-w-5xl mx-auto pb-24">
          <div className="rounded-xl border border-[#1F2937] p-10 md:p-14 text-center bg-gradient-to-br from-[#0A0F1E] to-[#1a1a2e]">
            <h2 className="font-space font-bold text-3xl md:text-4xl text-white mb-4">Ready to run your first FEA simulation?</h2>
            <p className="text-[#9CA3AF] text-lg mb-8 max-w-xl mx-auto">No ANSYS license. No CAD lab. No hardware. Just design and prove it.</p>
            <Link href="/dashboard" className="inline-flex h-12 px-8 bg-[#F97316] hover:bg-[#EA6C0A] text-white font-bold rounded-md items-center justify-center transition-all hover:shadow-[0_4px_12px_rgba(249,115,22,0.4)]">
              Create Free Account <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
