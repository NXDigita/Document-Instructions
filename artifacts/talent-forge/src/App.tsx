import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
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

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/designvault" component={DesignVault} />
      <Route path="/designvault/:projectId" component={DesignVault} />
      <Route path="/simforge" component={SimForge} />
      <Route path="/simforge/:runId" component={SimForgeRun} />
      <Route path="/mechedge" component={MechEdge} />
      <Route path="/challenges" component={Challenges} />
      <Route path="/challenges/:id" component={Challenges} />
      <Route path="/portfolio/:username" component={Portfolio} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
