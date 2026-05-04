import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Dashboard from "@/pages/Dashboard";
import PatientDetails from "@/pages/PatientDetails";
import MedicationAdmin from "@/pages/MedicationAdmin";
import Alerts from "@/pages/Alerts";
import ISBARPage from "@/pages/ISBARPage";
import Navbar from "@/components/Navbar";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Dashboard} />
      <Route path={"/alerts"} component={Alerts} />
      <Route path={"/patient/:id"} component={PatientDetails} />
      <Route path={"/patient/:id/medication/:medicationId"} component={MedicationAdmin} />
      <Route path={"/patient/:id/isbar"} component={ISBARPage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable>
        <TooltipProvider>
          <Navbar />
          <Router />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
