import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import AuthGate from "./components/AuthGate";
import Home from "./pages/Home";
import { lazy, Suspense } from "react";

// Lazy load pages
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
const Login = lazy(() => import("./pages/Login"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));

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

function ProtectedRoute({ component: Component }: { component: React.ComponentType<any> }) {
  return (
    <AuthGate>
      <Component />
    </AuthGate>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        {/* Public routes - login pages */}
        <Route path="/login" component={Login} />
        <Route path="/admin" component={AdminLogin} />

        {/* Protected routes - all content requires authentication */}
        <Route path="/">
          {() => <ProtectedRoute component={Home} />}
        </Route>
        <Route path="/executive-summary">
          {() => <ProtectedRoute component={ExecutiveSummary} />}
        </Route>
        <Route path="/proof-of-value">
          {() => <ProtectedRoute component={ProofOfValue} />}
        </Route>
        <Route path="/p-toket">
          {() => <ProtectedRoute component={PToketShowcase} />}
        </Route>
        <Route path="/deep-dives">
          {() => <ProtectedRoute component={DeepDiveIndex} />}
        </Route>
        <Route path="/deep-dives/:slug">
          {() => <ProtectedRoute component={DeepDive} />}
        </Route>
        <Route path="/workflows">
          {() => <ProtectedRoute component={WorkflowIndex} />}
        </Route>
        <Route path="/workflows/:slug">
          {() => <ProtectedRoute component={WorkflowPage} />}
        </Route>
        <Route path="/tools">
          {() => <ProtectedRoute component={ToolIndex} />}
        </Route>
        <Route path="/tools/:slug">
          {() => <ProtectedRoute component={ToolPage} />}
        </Route>
        <Route path="/glossary">
          {() => <ProtectedRoute component={Glossary} />}
        </Route>
        <Route path="/knowledge-centre">
          {() => <ProtectedRoute component={KnowledgeCentre} />}
        </Route>
        <Route path="/co-creation">
          {() => <ProtectedRoute component={CoCreation} />}
        </Route>
        <Route path="/documents">
          {() => <ProtectedRoute component={Documents} />}
        </Route>
        <Route path="/chat">
          {() => <ProtectedRoute component={AIChat} />}
        </Route>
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
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
