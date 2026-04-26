import { Switch, Route, Router as WouterRouter, useLocation, Redirect } from "wouter";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { ClerkProvider, SignIn, SignUp, Show, useClerk } from "@clerk/react";
import { dark } from "@clerk/themes";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, type ComponentType } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import NotFound from "@/pages/not-found";

import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import DesignVault from "@/pages/DesignVault";
import SimForge from "@/pages/SimForge";
import SimForgeRun from "@/pages/SimForgeRun";
import MechEdge from "@/pages/MechEdge";
import Challenges from "@/pages/Challenges";
import Portfolio from "@/pages/Portfolio";
import Leaderboard from "@/pages/Leaderboard";

const queryClient = new QueryClient();

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

if (!clerkPubKey) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY");
}

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

function makeClerkAppearance(mode: "dark" | "light") {
  const isDark = mode === "dark";
  const palette = isDark
    ? {
        bgCard: "#111827",
        bgInput: "#0A0F1E",
        bgFooter: "#0A0F1E",
        borderLine: "#1F2937",
        textPrimary: "#F9FAFB",
        textSecondary: "#9CA3AF",
        textMuted: "#6B7280",
        textLabel: "#E5E7EB",
        socialBg: "#0A0F1E",
        socialHover: "#1F2937",
        alertBg: "rgba(127, 29, 29, 0.3)",
        alertBorder: "#7F1D1D",
      }
    : {
        bgCard: "#FFFFFF",
        bgInput: "#FFFFFF",
        bgFooter: "#F9FAFB",
        borderLine: "#E5E7EB",
        textPrimary: "#111827",
        textSecondary: "#4B5563",
        textMuted: "#6B7280",
        textLabel: "#374151",
        socialBg: "#FFFFFF",
        socialHover: "#F3F4F6",
        alertBg: "rgba(254, 226, 226, 0.6)",
        alertBorder: "#FCA5A5",
      };

  return {
    baseTheme: isDark ? dark : undefined,
    cssLayerName: "clerk",
    options: {
      logoPlacement: "inside" as const,
      logoLinkUrl: basePath || "/",
      logoImageUrl: `${typeof window !== "undefined" ? window.location.origin : ""}${basePath}/logo.svg`,
      socialButtonsPlacement: "top" as const,
      socialButtonsVariant: "blockButton" as const,
    },
    variables: {
      colorPrimary: "#F97316",
      colorForeground: palette.textPrimary,
      colorMutedForeground: palette.textSecondary,
      colorDanger: "#EF4444",
      colorBackground: palette.bgCard,
      colorInput: palette.bgInput,
      colorInputForeground: palette.textPrimary,
      colorNeutral: palette.borderLine,
      fontFamily: "'Inter', system-ui, sans-serif",
      borderRadius: "0.5rem",
    },
    elements: {
      rootBox: "w-full",
      cardBox: `rounded-2xl w-[440px] max-w-full overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,${isDark ? "0.5" : "0.15"})]`,
      card: "!shadow-none !border-0 !bg-transparent !rounded-none px-2",
      footer: "!shadow-none !rounded-none px-6 py-4",
      main: "gap-4",
      headerTitle: "font-bold text-2xl",
      headerSubtitle: "text-sm",
      socialButtonsBlockButton: "transition-colors h-11",
      socialButtonsBlockButtonText: "font-medium",
      dividerText: "text-xs uppercase tracking-wider",
      formFieldLabel: "text-xs font-medium uppercase tracking-wider",
      formButtonPrimary:
        "bg-[#F97316] hover:bg-[#EA6C0A] text-white font-bold h-11 shadow-[0_4px_12px_rgba(249,115,22,0.3)] normal-case",
      footerActionText: "text-sm",
      footerActionLink: "text-[#F97316] hover:text-[#FB923C] font-medium",
      identityPreviewEditButton: "text-[#F97316] hover:text-[#FB923C]",
      formFieldSuccessText: "text-[#22C55E]",
      alertText: "text-[#EF4444] text-sm",
      formFieldRow: "space-y-1.5",
      logoBox: "justify-center mb-2",
      logoImage: "h-8 w-auto",
      formResendCodeLink: "text-[#F97316] hover:text-[#FB923C]",
    },
  };
}

function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-[#0A0F1E] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(249,115,22,0.15), transparent 50%), radial-gradient(circle at 80% 70%, rgba(59,130,246,0.1), transparent 50%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#F97316 1px, transparent 1px), linear-gradient(90deg, #F97316 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative z-10 w-full max-w-[440px]">
        <div className="text-center mb-6">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/20 uppercase tracking-wider">
            Mech Lab Access
          </span>
        </div>
        {children}
        <p className="text-center text-xs text-[#6B7280] mt-6 font-mono">
          Forging the next generation of mechanical engineers.
        </p>
      </div>
    </div>
  );
}

function SignInPage() {
  return (
    <AuthLayout>
      <SignIn
        routing="path"
        path={`${basePath}/sign-in`}
        signUpUrl={`${basePath}/sign-up`}
        fallbackRedirectUrl={`${basePath}/dashboard`}
      />
    </AuthLayout>
  );
}

function SignUpPage() {
  return (
    <AuthLayout>
      <SignUp
        routing="path"
        path={`${basePath}/sign-up`}
        signInUrl={`${basePath}/sign-in`}
        fallbackRedirectUrl={`${basePath}/dashboard`}
      />
    </AuthLayout>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const qc = useQueryClient();
  const prevUserIdRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = addListener(({ user }) => {
      const userId = user?.id ?? null;
      if (
        prevUserIdRef.current !== undefined &&
        prevUserIdRef.current !== userId
      ) {
        qc.clear();
      }
      prevUserIdRef.current = userId;
    });
    return unsubscribe;
  }, [addListener, qc]);

  return null;
}

function HomeRedirect() {
  return (
    <>
      <Show when="signed-in">
        <Redirect to="/dashboard" />
      </Show>
      <Show when="signed-out">
        <Landing />
      </Show>
    </>
  );
}

function Protected<P extends object>(Component: ComponentType<P>) {
  return function Guarded(props: P) {
    return (
      <>
        <Show when="signed-in">
          <Component {...props} />
        </Show>
        <Show when="signed-out">
          <Redirect to="/sign-in" />
        </Show>
      </>
    );
  };
}

const ProtectedDashboard = Protected(Dashboard);
const ProtectedDesignVault = Protected(DesignVault);
const ProtectedSimForge = Protected(SimForge);
const ProtectedSimForgeRun = Protected(SimForgeRun);
const ProtectedMechEdge = Protected(MechEdge);
const ProtectedChallenges = Protected(Challenges);
const ProtectedPortfolio = Protected(Portfolio);
const ProtectedLeaderboard = Protected(Leaderboard);

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomeRedirect} />
      <Route path="/sign-in/*?" component={SignInPage} />
      <Route path="/sign-up/*?" component={SignUpPage} />
      <Route path="/dashboard" component={ProtectedDashboard} />
      <Route path="/designvault" component={ProtectedDesignVault} />
      <Route path="/designvault/:projectId" component={ProtectedDesignVault} />
      <Route path="/simforge" component={ProtectedSimForge} />
      <Route path="/simforge/:runId" component={ProtectedSimForgeRun} />
      <Route path="/mechedge" component={ProtectedMechEdge} />
      <Route path="/challenges" component={ProtectedChallenges} />
      <Route path="/challenges/:id" component={ProtectedChallenges} />
      <Route path="/portfolio/:username" component={ProtectedPortfolio} />
      <Route path="/leaderboard" component={ProtectedLeaderboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();
  const { resolvedTheme } = useTheme();
  const appearance = useMemo(
    () => makeClerkAppearance(resolvedTheme === "light" ? "light" : "dark"),
    [resolvedTheme],
  );

  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={appearance}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      localization={{
        signIn: {
          start: {
            title: "Sign in to Talent Forge",
            subtitle: "Continue building your mech engineering portfolio",
          },
        },
        signUp: {
          start: {
            title: "Join Talent Forge",
            subtitle: "Forge your skills. Ship real engineering work.",
          },
        },
      }}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <QueryClientProvider client={queryClient}>
        <ClerkQueryClientCacheInvalidator />
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <WouterRouter base={basePath}>
        <ClerkProviderWithRoutes />
      </WouterRouter>
    </ThemeProvider>
  );
}

export default App;
