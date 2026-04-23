import { Link } from "wouter";
import { Settings, Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { mockUser } from "@/data/mockData";

export function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full h-16 border-b border-border bg-[#0A0F1E] flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl">⚙️</span>
          <span className="font-space font-bold text-white text-lg tracking-tight group-hover:text-[#F97316] transition-colors">Talent Forge</span>
        </Link>
        <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/20 uppercase">
          Mech Lab
        </span>
      </div>

      <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
        <Link href="/designvault" className="hover:text-white transition-colors">Design Vault</Link>
        <Link href="/simforge" className="hover:text-white transition-colors">SimForge</Link>
        <Link href="/mechedge" className="hover:text-white transition-colors">MechEdge</Link>
        <Link href="/challenges" className="hover:text-white transition-colors">Challenges</Link>
        <Link href="/leaderboard" className="hover:text-white transition-colors">Leaderboard</Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden lg:flex relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search challenges, designs..." 
            className="h-9 w-64 bg-[#1A2232] border border-border rounded-md pl-9 pr-4 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] transition-all"
          />
        </div>
        <button className="text-muted-foreground hover:text-white transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-[#F97316] rounded-full border-2 border-[#0A0F1E]"></span>
        </button>
        <Avatar className="w-8 h-8 border border-border cursor-pointer">
          <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${mockUser.avatar}&backgroundColor=F97316&textColor=ffffff`} />
          <AvatarFallback className="bg-[#F97316] text-white text-xs">{mockUser.avatar}</AvatarFallback>
        </Avatar>
      </div>
    </nav>
  );
}