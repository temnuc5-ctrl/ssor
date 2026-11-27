import { Navigate, Route, Routes } from "react-router-dom";
import { AppProvider } from "./hooks/useApp";
import { AppShell } from "./components/layout/AppShell";
import Overview from "./pages/Overview";
import EmployeePerformance from "./pages/EmployeePerformance";
import EmployeeProfile from "./pages/EmployeeProfile";
import Employees from "./pages/Employees";
import Supervisors from "./pages/Supervisors";
import Teams from "./pages/Teams";
import TeamDetail from "./pages/TeamDetail";
import Behavioral from "./pages/Behavioral";
import Hse from "./pages/Hse";
import Actions from "./pages/Actions";
import Training from "./pages/Training";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Overview />} />
          <Route path="/performance" element={<EmployeePerformance />} />
          <Route path="/performance/employees/:id" element={<EmployeeProfile />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/employees/:id" element={<EmployeeProfile />} />
          <Route path="/supervisors" element={<Supervisors />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/teams/:id" element={<TeamDetail />} />
          <Route path="/behavioral" element={<Behavioral />} />
          <Route path="/hse" element={<Hse />} />
          <Route path="/actions" element={<Actions />} />
          <Route path="/training" element={<Training />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}
