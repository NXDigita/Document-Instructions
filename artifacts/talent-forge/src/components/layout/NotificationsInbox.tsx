import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Award,
  Trophy,
  Sparkles,
  Check,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockNotifications, type MockNotification } from "@/data/mockData";

type Filter = "all" | "unread";

function statusBadge(n: MockNotification) {
  switch (n.status) {
    case "SAFE":
      return { label: "SAFE", cls: "bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/30" };
    case "WARN":
      return { label: "WARN", cls: "bg-[#FBBF24]/15 text-[#FBBF24] border-[#FBBF24]/30" };
    case "CRITICAL":
      return { label: "CRITICAL", cls: "bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30" };
    case "NEW":
      return { label: "NEW", cls: "bg-[#F97316]/15 text-[#F97316] border-[#F97316]/30" };
    case "MINTED":
      return { label: "MINTED", cls: "bg-[#A855F7]/15 text-[#A855F7] border-[#A855F7]/30" };
    case "INFO":
    default:
      return { label: "INFO", cls: "bg-[#60A5FA]/15 text-[#60A5FA] border-[#60A5FA]/30" };
  }
}

function kindIcon(n: MockNotification) {
  const cls = "w-4 h-4";
  switch (n.kind) {
    case "sim":
      return n.status === "CRITICAL" ? (
        <Flame className={`${cls} text-[#EF4444]`} />
      ) : n.status === "WARN" ? (
        <AlertTriangle className={`${cls} text-[#FBBF24]`} />
      ) : (
        <CheckCircle2 className={`${cls} text-[#22C55E]`} />
      );
    case "challenge":
      return <Trophy className={`${cls} text-[#F97316]`} />;
    case "badge":
      return <Award className={`${cls} text-[#A855F7]`} />;
    case "system":
    default:
      return <Sparkles className={`${cls} text-[#60A5FA]`} />;
  }
}

export function NotificationsInbox() {
  const [items, setItems] = useState<MockNotification[]>(mockNotifications);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();

  const unreadCount = useMemo(
    () => items.filter((n) => n.unread).length,
    [items],
  );

  const visible = useMemo(
    () => (filter === "unread" ? items.filter((n) => n.unread) : items),
    [items, filter],
  );

  const markAllRead = () =>
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));

  const handleClick = (n: MockNotification) => {
    setItems((prev) =>
      prev.map((x) => (x.id === n.id ? { ...x, unread: false } : x)),
    );
    setOpen(false);
    setLocation(n.href);
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
          className="relative inline-flex items-center justify-center w-9 h-9 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors focus:outline-none focus:ring-2 focus:ring-[#F97316]"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#F97316] text-[10px] font-bold leading-[16px] text-white text-center border-2 border-[#0A0F1E]">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-[380px] p-0 bg-[#111827] border-[#1F2937] text-white overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#1F2937]">
          <div className="flex items-center gap-2">
            <span className="font-space font-bold text-sm tracking-tight">
              Notifications
            </span>
            {unreadCount > 0 && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F97316]/15 text-[#F97316] border border-[#F97316]/30 uppercase tracking-wider">
                {unreadCount} new
              </span>
            )}
          </div>
          <button
            onClick={markAllRead}
            disabled={unreadCount === 0}
            className="text-[11px] font-medium text-[#9CA3AF] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 transition-colors"
          >
            <Check className="w-3 h-3" /> Mark all read
          </button>
        </div>

        <div className="flex items-center gap-1 px-3 py-2 border-b border-[#1F2937] bg-[#0A0F1E]/40">
          {(["all", "unread"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded transition-colors ${
                filter === f
                  ? "bg-[#F97316]/15 text-[#F97316] border border-[#F97316]/30"
                  : "text-[#9CA3AF] hover:text-white border border-transparent"
              }`}
            >
              {f}
              {f === "unread" && unreadCount > 0 ? ` (${unreadCount})` : ""}
            </button>
          ))}
        </div>

        <div className="max-h-[420px] overflow-y-auto">
          {visible.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <Bell className="w-6 h-6 mx-auto text-[#4B5563] mb-2" />
              <p className="text-sm text-[#9CA3AF]">You're all caught up.</p>
              <p className="text-xs text-[#6B7280] mt-1">
                Run a simulation or accept a challenge to see updates here.
              </p>
            </div>
          ) : (
            visible.map((n) => {
              const badge = statusBadge(n);
              return (
                <button
                  key={n.id}
                  onClick={() => handleClick(n)}
                  className={`w-full text-left px-4 py-3 border-b border-[#1F2937] last:border-b-0 hover:bg-[#1F2937]/60 transition-colors flex gap-3 ${
                    n.unread ? "bg-[#0A0F1E]/40" : ""
                  }`}
                >
                  <div className="mt-0.5 shrink-0 relative">
                    {kindIcon(n)}
                    {n.unread && (
                      <span className="absolute -top-1 -left-1 w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={`text-sm leading-snug truncate ${
                          n.unread ? "font-semibold text-white" : "text-[#E5E7EB]"
                        }`}
                      >
                        {n.title}
                      </p>
                      <span
                        className={`shrink-0 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider ${badge.cls}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <p className="text-xs text-[#9CA3AF] mt-0.5 line-clamp-2">
                      {n.body}
                    </p>
                    <div className="flex items-center justify-between mt-1.5">
                      {n.meta && (
                        <span className="text-[10px] font-mono text-[#6B7280] truncate">
                          {n.meta}
                        </span>
                      )}
                      <span className="text-[10px] font-mono text-[#6B7280] shrink-0 ml-2">
                        {n.time}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[#1F2937] bg-[#0A0F1E]/40 text-center">
          <button
            onClick={() => {
              setOpen(false);
              setLocation("/dashboard");
            }}
            className="text-[11px] font-medium text-[#F97316] hover:text-[#FB923C] transition-colors"
          >
            View activity feed →
          </button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
