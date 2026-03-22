import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { lazy, Suspense } from "react";

// Lazy load pages
const Login = lazy(() => import("./pages/Login"));
const ExecutiveSummary = lazy(() => import("./pages/ExecutiveSummary"));
const DeepDive = lazy(() => import("./pages/DeepDive"));
const DeepDiveIndex = lazy(() => import("./pages/DeepDiveIndex"));
const WorkflowPage = lazy(() => import("./pages/WorkflowPage"));
const WorkflowIndex = lazy(() => import("./pages/WorkflowIndex"));
const ToolPage = lazy(() => import("./pages/ToolPage"));
const ToolIndex = lazy(() => import("./pages/ToolIndex"));
const Glossary = lazy(() => import("./pages/Glossary"));
const Documents = lazy(() => import("./pages/Documents"));
const ProofOfValue = lazy(() => import("./pages/ProofOfValue"));
const AIChat = lazy(() => import("./pages/AIChat"));
const PToketShowcase = lazy(() => import("./pages/PToketShowcase"));
const CoCreation = lazy(() => import("./pages/CoCreation"));
const KnowledgeCentre = lazy(() => import("./pages/KnowledgeCentre"));
const WalletDemo = lazy(() => import("./pages/WalletDemo"));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground text-sm font-sans">Loading...</p>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/login" component={Login} />
        <Route path="/executive-summary" component={ExecutiveSummary} />
        <Route path="/proof-of-value" component={ProofOfValue} />
        <Route path="/p-toket" component={PToketShowcase} />
        <Route path="/deep-dives" component={DeepDiveIndex} />
        <Route path="/deep-dives/:slug" component={DeepDive} />
        <Route path="/workflows" component={WorkflowIndex} />
        <Route path="/workflows/:slug" component={WorkflowPage} />
        <Route path="/tools" component={ToolIndex} />
        <Route path="/tools/:slug" component={ToolPage} />
        <Route path="/glossary" component={Glossary} />
        <Route path="/co-creation" component={CoCreation} />
        <Route path="/knowledge-centre" component={KnowledgeCentre} />
        <Route path="/wallet-demo" component={WalletDemo} />
        <Route path="/documents" component={Documents} />
        <Route path="/chat" component={AIChat} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
