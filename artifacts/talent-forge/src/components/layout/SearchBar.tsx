import { useState, useRef, useEffect, useMemo } from "react";
import { useLocation } from "wouter";
import { Search, Trophy, GitBranch, User } from "lucide-react";
import { mockChallenges, mockRecentSimulations, mockLeaderboard } from "@/data/mockData";

type Result = {
  id: string;
  type: "challenge" | "design" | "engineer";
  title: string;
  subtitle: string;
  href: string;
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [, navigate] = useLocation();

  const allResults = useMemo<Result[]>(() => {
    const challenges: Result[] = mockChallenges.map(c => ({
      id: c.id,
      type: "challenge",
      title: c.title,
      subtitle: `${c.domain} · ${c.difficulty} · ${c.status}`,
      href: `/challenges/${c.id}`,
    }));
    const designs: Result[] = mockRecentSimulations.map(s => ({
      id: s.id,
      type: "design",
      title: s.project,
      subtitle: `${s.type} · ${s.status} · Score ${s.score}`,
      href: `/designvault/${s.project}`,
    }));
    const engineers: Result[] = mockLeaderboard.map(e => ({
      id: slug(e.name),
      type: "engineer",
      title: e.name,
      subtitle: `Rank #${e.rank} · ${e.xp.toLocaleString()} XP`,
      href: `/portfolio/${slug(e.name)}`,
    }));
    return [...challenges, ...designs, ...engineers];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allResults
      .filter(r => r.title.toLowerCase().includes(q) || r.subtitle.toLowerCase().includes(q))
      .slice(0, 8);
  }, [query, allResults]);

  useEffect(() => setActiveIdx(0), [query]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const go = (r: Result) => {
    navigate(r.href);
    setOpen(false);
    setQuery("");
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (!open || filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx(i => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx(i => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(filtered[activeIdx]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const grouped = useMemo(() => {
    const g: Record<string, Result[]> = { challenge: [], design: [], engineer: [] };
    filtered.forEach(r => g[r.type].push(r));
    return g;
  }, [filtered]);

  const groupMeta: Record<string, { label: string; Icon: typeof Trophy }> = {
    challenge: { label: "Challenges", Icon: Trophy },
    design: { label: "Designs", Icon: GitBranch },
    engineer: { label: "Engineers", Icon: User },
  };

  let runningIdx = -1;

  return (
    <div ref={containerRef} className="hidden lg:flex relative">
      <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
      <input
        type="text"
        value={query}
        onChange={e => { setQuery(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKey}
        placeholder="Search challenges, designs, engineers..."
        className="h-9 w-72 bg-[#1A2232] border border-border rounded-md pl-9 pr-14 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] transition-all"
      />
      <kbd className="absolute right-2 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-0.5 h-5 px-1.5 rounded bg-[#0A0F1E] border border-[#1F2937] text-[10px] font-mono text-muted-foreground pointer-events-none">
        ⌘K
      </kbd>
      {open && query.trim() && (
        <div className="absolute top-11 left-0 w-[420px] max-h-[480px] overflow-y-auto bg-[#0F1626] border border-[#1F2937] rounded-md shadow-2xl z-50 custom-scrollbar">
          {filtered.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-muted-foreground">
              No matches for <span className="text-white font-mono">"{query}"</span>
            </div>
          ) : (
            <div className="py-2">
              {(["challenge", "design", "engineer"] as const).map(type => {
                const items = grouped[type];
                if (!items.length) return null;
                const { label, Icon } = groupMeta[type];
                return (
                  <div key={type} className="mb-1">
                    <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider font-mono font-semibold text-[#F97316] flex items-center gap-1.5">
                      <Icon className="w-3 h-3" /> {label}
                    </div>
                    {items.map(r => {
                      runningIdx++;
                      const isActive = runningIdx === activeIdx;
                      return (
                        <button
                          key={r.type + r.id}
                          onClick={() => go(r)}
                          onMouseEnter={() => setActiveIdx(filtered.indexOf(r))}
                          className={`w-full text-left px-3 py-2 flex flex-col gap-0.5 transition-colors ${isActive ? "bg-[#F97316]/10 border-l-2 border-[#F97316]" : "border-l-2 border-transparent hover:bg-[#1A2232]"}`}
                        >
                          <span className="text-sm text-white font-medium truncate">{r.title}</span>
                          <span className="text-xs text-muted-foreground truncate">{r.subtitle}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
              <div className="px-3 py-2 mt-1 border-t border-[#1F2937] text-[10px] font-mono text-muted-foreground flex items-center justify-between">
                <span>{filtered.length} result{filtered.length === 1 ? "" : "s"}</span>
                <span>↑↓ navigate · ↵ open · esc close</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
