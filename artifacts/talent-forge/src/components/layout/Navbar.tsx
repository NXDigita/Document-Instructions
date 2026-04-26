import { Link } from "wouter";
import { Bell, LogOut } from "lucide-react";
import { Show, useUser, useClerk } from "@clerk/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockUser } from "@/data/mockData";
import { SearchBar } from "@/components/layout/SearchBar";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { ThemeToggle } from "@/components/ThemeToggle";

function UserMenu() {
  const { user } = useUser();
  const { signOut } = useClerk();

  const initials =
    (user?.firstName?.[0] ?? "") + (user?.lastName?.[0] ?? "") ||
    user?.username?.slice(0, 2).toUpperCase() ||
    user?.primaryEmailAddress?.emailAddress?.slice(0, 2).toUpperCase() ||
    mockUser.avatar;

  const displayName =
    user?.fullName ||
    user?.username ||
    user?.primaryEmailAddress?.emailAddress ||
    "Engineer";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-[#F97316]">
          <Avatar className="w-8 h-8 border border-border cursor-pointer">
            <AvatarImage src={user?.imageUrl} />
            <AvatarFallback className="bg-[#F97316] text-white text-xs font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-56 bg-[#111827] border-[#1F2937] text-white"
      >
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-0.5">
            <p className="text-sm font-medium leading-none truncate">
              {displayName}
            </p>
            <p className="text-xs leading-none text-[#9CA3AF] truncate">
              {user?.primaryEmailAddress?.emailAddress}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-[#1F2937]" />
        <Link href="/dashboard">
          <DropdownMenuItem className="cursor-pointer focus:bg-[#1F2937] focus:text-white">
            Dashboard
          </DropdownMenuItem>
        </Link>
        <Link href={`/portfolio/${mockUser.username}`}>
          <DropdownMenuItem className="cursor-pointer focus:bg-[#1F2937] focus:text-white">
            My Portfolio
          </DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator className="bg-[#1F2937]" />
        <DropdownMenuItem
          className="cursor-pointer text-[#EF4444] focus:bg-[#7F1D1D]/30 focus:text-[#EF4444]"
          onSelect={() => signOut({ redirectUrl: "/" })}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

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
        <SearchBar />
        <ThemeToggle />
        <Show when="signed-in">
          <CommandPalette />
          <button className="text-muted-foreground hover:text-white transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-[#F97316] rounded-full border-2 border-[#0A0F1E]"></span>
          </button>
          <UserMenu />
        </Show>
        <Show when="signed-out">
          <Link
            href="/sign-in"
            className="hidden sm:inline-flex h-9 items-center px-4 text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex h-9 items-center px-4 text-sm font-bold rounded-md bg-[#F97316] hover:bg-[#EA6C0A] text-white transition-all shadow-[0_2px_8px_rgba(249,115,22,0.25)]"
          >
            Get Started
          </Link>
        </Show>
      </div>
    </nav>
  );
}
