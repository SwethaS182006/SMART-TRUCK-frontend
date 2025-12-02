import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./components/pages/HomePage";
import Login from "./components/pages/Login";
import Dashboard from "./components/pages/Dashboard";
import LiveMap from "./components/pages/LiveMap";
import DriverManagement from "./components/pages/DriverManagement";
import FleetStatus from "./components/pages/FleetStatus";
import Maintenance from "./components/pages/Maintenance";
import ProtectedRoute from "./components/ProtectedRoute";
import TruckList from "./components/pages/TruckList";
import TruckDashboard from "./components/pages/TruckDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/livemap"
          element={
            <ProtectedRoute>
              <LiveMap />
            </ProtectedRoute>
          }
        />

        <Route
          path="/drivers"
          element={
            <ProtectedRoute>
              <DriverManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/fleetstatus"
          element={
            <ProtectedRoute>
              <FleetStatus />
            </ProtectedRoute>
          }
        />

        <Route
          path="/maintenance"
          element={
            <ProtectedRoute>
              <Maintenance />
            </ProtectedRoute>
          }
        />
        <Route path="/trucks" element={<TruckList />} />
        <Route path="/truck/:id" element={<TruckDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;