import { useState, useEffect, useMemo } from "react";
import { useLocation } from "wouter";
import { useClerk } from "@clerk/react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  LayoutDashboard,
  Boxes,
  Cpu,
  GraduationCap,
  Trophy,
  Crown,
  User,
  GitBranch,
  LogOut,
  Plus,
  Play,
  Sparkles,
} from "lucide-react";
import {
  mockChallenges,
  mockRecentSimulations,
  mockLeaderboard,
  mockUser,
} from "@/data/mockData";

const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [, navigate] = useLocation();
  const { signOut } = useClerk();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    setTimeout(fn, 0);
  };

  const go = (path: string) => run(() => navigate(path));

  const challenges = useMemo(() => mockChallenges.slice(0, 8), []);
  const designs = useMemo(() => mockRecentSimulations.slice(0, 8), []);
  const engineers = useMemo(() => mockLeaderboard.slice(0, 8), []);

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Jump to a page, design, challenge, or engineer..." />
      <CommandList className="max-h-[480px]">
        <CommandEmpty>No matches found.</CommandEmpty>

        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => go("/simforge")}>
            <Play className="mr-2 h-4 w-4 text-[#F97316]" />
            <span>Run a new simulation</span>
            <span className="ml-auto text-[10px] font-mono text-muted-foreground">SimForge</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/designvault")}>
            <Plus className="mr-2 h-4 w-4 text-[#F97316]" />
            <span>Create a new design project</span>
            <span className="ml-auto text-[10px] font-mono text-muted-foreground">Design Vault</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/challenges")}>
            <Sparkles className="mr-2 h-4 w-4 text-[#F97316]" />
            <span>Browse open challenges</span>
            <span className="ml-auto text-[10px] font-mono text-muted-foreground">Mission Control</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => go("/dashboard")}>
            <LayoutDashboard className="mr-2 h-4 w-4" />
            <span>Dashboard</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/designvault")}>
            <Boxes className="mr-2 h-4 w-4" />
            <span>Design Vault</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/simforge")}>
            <Cpu className="mr-2 h-4 w-4" />
            <span>SimForge</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/mechedge")}>
            <GraduationCap className="mr-2 h-4 w-4" />
            <span>MechEdge</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/challenges")}>
            <Trophy className="mr-2 h-4 w-4" />
            <span>Challenges</span>
          </CommandItem>
          <CommandItem onSelect={() => go("/leaderboard")}>
            <Crown className="mr-2 h-4 w-4" />
            <span>Leaderboard</span>
          </CommandItem>
          <CommandItem onSelect={() => go(`/portfolio/${mockUser.username}`)}>
            <User className="mr-2 h-4 w-4" />
            <span>My Portfolio</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Challenges">
          {challenges.map((c) => (
            <CommandItem
              key={c.id}
              value={`challenge ${c.id} ${c.title} ${c.domain} ${c.difficulty}`}
              onSelect={() => go(`/challenges/${c.id}`)}
            >
              <Trophy className="mr-2 h-4 w-4 text-[#FBBF24]" />
              <div className="flex flex-col min-w-0">
                <span className="truncate">{c.title}</span>
                <span className="text-[10px] font-mono text-muted-foreground">
                  {c.domain} · {c.difficulty} · {c.status}
                </span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Designs">
          {designs.map((d) => (
            <CommandItem
              key={d.id}
              value={`design ${d.id} ${d.project} ${d.type}`}
              onSelect={() => go(`/designvault/${d.project}`)}
            >
              <GitBranch className="mr-2 h-4 w-4 text-[#60A5FA]" />
              <div className="flex flex-col min-w-0">
                <span className="truncate font-mono text-[13px]">{d.project}</span>
                <span className="text-[10px] font-mono text-muted-foreground">
                  {d.type} · {d.status} · Score {d.score}
                </span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Engineers">
          {engineers.map((e) => (
            <CommandItem
              key={slug(e.name)}
              value={`engineer ${e.name}`}
              onSelect={() => go(`/portfolio/${slug(e.name)}`)}
            >
              <User className="mr-2 h-4 w-4 text-[#22C55E]" />
              <div className="flex flex-col min-w-0">
                <span className="truncate">{e.name}</span>
                <span className="text-[10px] font-mono text-muted-foreground">
                  Rank #{e.rank} · {e.xp.toLocaleString()} XP
                </span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Account">
          <CommandItem
            onSelect={() => run(() => signOut({ redirectUrl: "/" }))}
            className="text-[#EF4444]"
          >
            <LogOut className="mr-2 h-4 w-4" />
            <span>Sign out</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
