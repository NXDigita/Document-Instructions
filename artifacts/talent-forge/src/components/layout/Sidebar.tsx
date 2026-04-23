import { Link, useLocation } from "wouter";
import { 
  Home, 
  GitBranch, 
  Cpu, 
  Globe, 
  Target, 
  Trophy, 
  User, 
  Settings 
} from "lucide-react";
import { mockUser } from "@/data/mockData";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Design Vault", href: "/designvault", icon: GitBranch },
    { name: "SimForge", href: "/simforge", icon: Cpu },
    { name: "MechEdge", href: "/mechedge", icon: Globe },
  ];

  const secondaryNavItems = [
    { name: "Challenges", href: "/challenges", icon: Target },
    { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
    { name: "My Portfolio", href: `/portfolio/${mockUser.username}`, icon: User },
  ];

  const isActive = (path: string) => {
    if (path === "/dashboard" && location === "/dashboard") return true;
    if (path !== "/dashboard" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-[248px] bg-[#0A0F1E] border-r border-[#1F2937] flex flex-col z-40 overflow-y-auto hidden md:flex">
      {/* User Card */}
      <div className="p-4 border-b border-[#1F2937]">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-10 h-10 border border-border">
            <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${mockUser.avatar}&backgroundColor=F97316&textColor=ffffff`} />
            <AvatarFallback className="bg-[#F97316] text-white font-bold">{mockUser.avatar}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-space font-bold text-white leading-tight">{mockUser.name}</span>
            <span className="text-xs text-[#9CA3AF] leading-tight mt-0.5">{mockUser.role}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#9CA3AF]">TFES:</span>
          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20">
            {mockUser.tfesScore}/100
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-4">
        <nav className="space-y-1 px-2 mb-6">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium ${active ? 'bg-[#1F2937] text-white border-l-2 border-[#F97316]' : 'text-[#9CA3AF] hover:text-white hover:bg-[#1F2937]/50'}`}>
                <item.icon className={`w-4 h-4 ${active ? 'text-[#F97316]' : 'text-[#60A5FA]'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="h-px bg-[#1F2937] mx-4 mb-4"></div>

        <nav className="space-y-1 px-2 mb-6">
          {secondaryNavItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium ${active ? 'bg-[#1F2937] text-white border-l-2 border-[#F97316]' : 'text-[#9CA3AF] hover:text-white hover:bg-[#1F2937]/50'}`}>
                <item.icon className={`w-4 h-4 ${active ? 'text-[#F97316]' : 'text-[#60A5FA]'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="h-px bg-[#1F2937] mx-4 mb-4"></div>

        <nav className="space-y-1 px-2">
          <Link href="/settings" className="flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium text-[#9CA3AF] hover:text-white hover:bg-[#1F2937]/50">
            <Settings className="w-4 h-4 text-[#60A5FA]" />
            Settings
          </Link>
        </nav>
      </div>

      {/* XP Card */}
      <div className="p-4 border-t border-[#1F2937] bg-[#111827]">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-white">Expert → Master</span>
          <span className="text-[10px] font-mono text-[#FBBF24]">{mockUser.xp.toLocaleString()} / {mockUser.xpToNext.toLocaleString()} XP</span>
        </div>
        <div className="h-1.5 w-full bg-[#1F2937] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#FBBF24] rounded-full transition-all duration-1000"
            style={{ width: `${(mockUser.xp / mockUser.xpToNext) * 100}%` }}
          ></div>
        </div>
      </div>
    </aside>
  );
}