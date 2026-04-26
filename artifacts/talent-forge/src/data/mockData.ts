export const mockUser = {
  name: "Raj Kumar",
  username: "raj-kumar-mech",
  avatar: "RK",
  role: "Mechanical Eng. · Expert Tier 🟠",
  tfesScore: 86,
  xp: 4320,
  xpToNext: 6000,
  activeSimulations: 2,
  convergenceWarnings: 1,
  projectMatches: 4,
};

export const mockRecentSimulations = [
  { id: "run-001", status: "SAFE", project: "spur-gear-assembly", type: "FEA Structural", score: 89, sf: 2.84, duration: "4.2s", date: "1d ago", trigger: "Manual" },
  { id: "run-002", status: "CRITICAL", project: "bracket-mount-v1", type: "FEA Structural", score: 31, sf: 0.87, duration: "3.8s", date: "2d ago", trigger: "Auto" },
  { id: "run-003", status: "WARN", project: "pipe-bend-flow", type: "CFD Internal", score: 74, sf: null, detail: "ΔP: +12%", duration: "6.1s", date: "2d ago", trigger: "Manual" },
  { id: "run-004", status: "SAFE", project: "gear-train-4stage", type: "Kinematics", score: 92, sf: null, detail: "η: 94%", duration: "2.9s", date: "3d ago", trigger: "Manual" },
  { id: "run-005", status: "SAFE", project: "cooling-fin-array", type: "Thermal FEA", score: 87, sf: null, detail: "ΔT: 38°C", duration: "5.5s", date: "4d ago", trigger: "Manual" },
  { id: "run-006", status: "FAILED", project: "cam-follower-jump", type: "Kinematics", score: 28, sf: null, detail: "—", duration: "2.3s", date: "5d ago", trigger: "Auto" },
];

export const mockDomains = [
  { name: "FEA Structural", icon: "⚙️", attempts: 17, best: 96, avg: 87, bestSf: 3.42, status: "Verified" },
  { name: "CFD Flow", icon: "🌊", attempts: 9, best: 74, avg: 71, bestSf: null, status: "Progress" },
  { name: "CAD Modelling", icon: "📐", attempts: 12, best: 91, avg: 85, bestSf: null, status: "Verified" },
  { name: "Kinematics", icon: "🔄", attempts: 8, best: 92, avg: 83, bestSf: null, status: "Verified" },
  { name: "Manufacturing", icon: "🏭", attempts: 4, best: 78, avg: 76, bestSf: null, status: "Started" },
  { name: "Thermal", icon: "🌡️", attempts: 13, best: 87, avg: 82, bestSf: 4.1, status: "Verified" },
];

export const mockBadges = [
  { id: "b1", icon: "⚙️", title: "FEA Structural — Verified", score: 96, level: "Expert", sf: 3.42, date: "18 Jan 2025", token: "0x4c2b...f89a" },
  { id: "b2", icon: "📐", title: "CAD Modelling — Verified", score: 91, level: "Advanced", sf: null, date: "12 Jan 2025", token: "0x8a1c...d21e" },
  { id: "b3", icon: "🔄", title: "Kinematics — Verified", score: 92, level: "Advanced", sf: null, date: "05 Jan 2025", token: "0x2f9b...a17c" },
  { id: "b4", icon: "🌡️", title: "Thermal Analysis — Verified", score: 87, level: "Intermediate", sf: 4.1, date: "28 Dec 2024", token: "0x7e3d...c42f" },
];

export const mockChallenges = [
  { id: "c1", title: "FEA Analysis of a Cantilever Beam under Point Load", domain: "FEA Structural", difficulty: "Intermediate", reward: "320 XP + ₹9,500", progress: 72, due: "3 days", status: "IN PROGRESS" },
  { id: "c2", title: "CFD Heat Exchanger Flow Optimization", domain: "CFD Flow", difficulty: "Expert", reward: "450 XP + ₹12,000", progress: 0, due: "5 days", status: "NEW" },
  { id: "c3", title: "Planetary Gear Train Kinematics", domain: "Kinematics", difficulty: "Intermediate", reward: "280 XP + ₹8,000", progress: 100, due: "Completed", status: "COMPLETED" },
];

export const mockLeaderboard = [
  { rank: 1, name: "Raj M.", xp: 16400, trend: "up" },
  { rank: 2, name: "Divya K.", xp: 14200, trend: "down" },
  { rank: 3, name: "Arjun T.", xp: 12900, trend: "same" },
  { rank: 4, name: "Priya S.", xp: 11800, trend: "up" },
  { rank: 5, name: "Raj Kumar", xp: 11250, trend: "up", isCurrentUser: true },
  { rank: 6, name: "Amit P.", xp: 10900, trend: "down" },
];

export const terminalLogText = `[15:22:08.001] ✓ Project loaded: spur-gear-assembly
[15:22:08.032] ✓ Analysis type: FEA — Structural Static
[15:22:08.061] ✓ Challenge template: FEA_GEAR_003 loaded
[15:22:08.089] ✓ CIE engine v2.4.1 initialized
[15:22:08.120] → Importing CAD model: assembly_v3.step
[15:22:08.280] ✓ Geometry imported: 2 solids, 47 faces, 89 edges
[15:22:08.320]   Bounding box: 148mm × 62mm × 62mm
[15:22:08.355] → Checking geometry for defects...
[15:22:08.410] ✓ No degenerate faces found
[15:22:08.445] ✓ No self-intersections detected
[15:22:08.480] ✓ Volume integrity check: PASSED
                 Pinion volume:  98,432 mm³
                 Wheel volume:   312,188 mm³
[15:22:08.510] → Applying material: AISI 1045 Steel
[15:22:08.548]   Young's Modulus (E):        205,000 MPa
[15:22:08.560]   Poisson's Ratio (ν):        0.29
[15:22:08.572]   Yield Strength (Sy):        530 MPa
[15:22:08.584]   Ultimate Tensile Str. (Su): 625 MPa
[15:22:08.596]   Density (ρ):                7,850 kg/m³
[15:22:08.610] ✓ Material properties assigned to both bodies
[15:22:08.640] → Initializing adaptive meshing engine
[15:22:08.720] → Target element size: 2.0 mm (global)
[15:22:08.810] → Refinement zones: gear root fillet (0.5 mm)
                                    contact patches (0.8 mm)
[15:22:09.120] ✓ Mesh generation complete
                 Total elements:  42,800 (tetrahedral C3D4)
                 Total nodes:     64,200
                 Root fillet mesh: 8,400 elements (refined)
[15:22:09.150] → Running mesh quality checks...
[15:22:09.180]   Jacobian Ratio:         0.92  (threshold: >0.7) ✓
[15:22:09.195]   Aspect Ratio Max:       4.2   (threshold: <10)  ✓
[15:22:09.210]   Skewness Max:           0.41  (threshold: <0.9) ✓
[15:22:09.230] ✓ Mesh quality: ACCEPTABLE (0 distorted elements)
[15:22:09.260] → Applying boundary conditions
[15:22:09.310]   Fixed constraint: Wheel bore (all DOF fixed)
[15:22:09.350]   Applied torque:   450 N·m on pinion shaft
[15:22:09.385]   Contact pair:     Pinion tooth ↔ Wheel tooth
[15:22:09.420]   Contact type:     Frictionless (μ = 0.10)
[15:22:09.450] ✓ Boundary conditions verified — No underconstrained DOF
[15:22:09.480] → Launching sparse direct solver (PARDISO)
[15:22:09.500] → System: 192,600 DOF · 3 load steps
[15:22:09.530]   Step 1/3: Load 150 N·m — Iter 15 — Res: 8.2e-4 ✓
[15:22:09.620]   Step 2/3: Load 300 N·m — Iter 22 — Res: 4.1e-5 ✓
[15:22:09.750]   Step 3/3: Load 450 N·m — Iter 47 — Res: 2.1e-6 ✓
[15:22:09.780] ✓ CONVERGED at iteration 47  (residual: 2.1e-6)
[15:22:09.810] → Extracting von Mises stress field...
[15:22:09.850]   Peak von Mises Stress:     187.4 MPa
[15:22:09.865]   Location:                  Gear root fillet
[15:22:09.880]   Max Displacement:          0.043 mm
[15:22:09.895]   Reaction Force (bore):     6,842 N
[15:22:09.910] → Computing safety factor...
[15:22:09.930]   Safety Factor (SF):        530 / 187.4 = 2.84 ✅ SAFE
[15:22:09.945]   (Threshold: SF ≥ 1.5 → SAFE, SF 1.0–1.5 → WARN, SF<1.0→FAIL)
[15:22:09.960] → Contact pressure at tooth tip: 412 MPa — nominal ✓
[15:22:09.975] → Checking against challenge acceptance criteria...
[15:22:09.990]   SF ≥ 1.5:                  2.84  ✓
[15:22:10.005]   Max stress ≤ 0.9 × Sy:     187.4 ≤ 477 MPa ✓
[15:22:10.020]   Convergence achieved:       Res 2.1e-6  ✓
[15:22:10.035]   Mesh quality Jacobian ≥0.7: 0.92  ✓
[15:22:10.050] ✓ Stage 7 complete — All acceptance criteria PASSED
[15:22:10.080] → Computing performance score
[15:22:10.100]   Geometry Validity:         20/20  ████████████ 100%
[15:22:10.115]   Mesh Quality:              18/20  ███████████░  90%
[15:22:10.130]   Boundary Conditions:       20/20  ████████████ 100%
[15:22:10.145]   Solver Convergence:        19/20  ███████████░  95%
[15:22:10.160]   Safety Factor Margin:      12/20  ███████░░░░░  60%
                 ⚠ SF could improve with optimized root profile
[15:22:10.175] → Total Score: 89/100
[15:22:10.195] → Certifying on Talent Forge CIE ledger
[15:22:10.220] ✓ Score cryptographically signed: sha256:d7a3f1...
[15:22:10.250] → Minting NFT Badge: "Gear FEA Analysis — Verified"
[15:22:10.380] ✓ Badge minted on Polygon PoS: 0x4c2b...f89a
[15:22:10.400] → TFES score updated: 82 → 86 (+4 points)
[15:22:10.420] → +320 XP added to Raj Kumar
[15:22:10.440] ✓ Portfolio updated: raj-kumar-mech.talentforge.io`;

export type NotificationKind = "sim" | "challenge" | "badge" | "system";

export interface MockNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  meta?: string;
  href: string;
  time: string;
  unread: boolean;
  status?: "SAFE" | "WARN" | "CRITICAL" | "NEW" | "MINTED" | "INFO";
}

export const mockNotifications: MockNotification[] = [
  {
    id: "n1",
    kind: "sim",
    title: "FEA passed — spur-gear-assembly",
    body: "Safety Factor 2.84 · Peak σ 187.4 MPa · Score 89/100",
    meta: "run-001 · AISI 1045 Steel",
    href: "/simforge/run-001",
    time: "2 min ago",
    unread: true,
    status: "SAFE",
  },
  {
    id: "n2",
    kind: "badge",
    title: "Badge minted: Gear FEA Analysis — Verified",
    body: "Cryptographic credential added to your portfolio.",
    meta: "Polygon PoS · 0x4c2b…f89a",
    href: "/portfolio/raj-kumar-mech",
    time: "5 min ago",
    unread: true,
    status: "MINTED",
  },
  {
    id: "n3",
    kind: "sim",
    title: "Critical stress detected — bracket-mount-v1",
    body: "SF 0.87 — exceeds yield in fillet zone. Re-design required.",
    meta: "run-002 · auto-retry triggered",
    href: "/simforge/run-002",
    time: "1 hr ago",
    unread: true,
    status: "CRITICAL",
  },
  {
    id: "n4",
    kind: "challenge",
    title: "New challenge invite: CFD Heat Exchanger",
    body: "Expert tier · 450 XP + ₹12,000 · 5 days remaining",
    meta: "Recommended by MechEdge based on your CFD progress",
    href: "/challenges/c2",
    time: "3 hr ago",
    unread: true,
    status: "NEW",
  },
  {
    id: "n5",
    kind: "challenge",
    title: "Cantilever Beam — 72% complete",
    body: "Pick up where you left off. Mesh ready, BCs applied.",
    meta: "FEA Structural · Intermediate",
    href: "/challenges/c1",
    time: "Yesterday",
    unread: false,
    status: "INFO",
  },
  {
    id: "n6",
    kind: "sim",
    title: "CFD warning — pipe-bend-flow",
    body: "ΔP +12% above target. Review inlet velocity profile.",
    meta: "run-003 · CFD Internal",
    href: "/simforge/run-003",
    time: "2 days ago",
    unread: false,
    status: "WARN",
  },
  {
    id: "n7",
    kind: "system",
    title: "TFES score updated: 82 → 86",
    body: "Your Talent Forge Engineering Score climbed by 4 points.",
    meta: "Triggered by run-001 verification",
    href: "/dashboard",
    time: "2 days ago",
    unread: false,
    status: "INFO",
  },
];
