import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout/DashboardLayout";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import GuestRoute from "./components/routes/GuestRoute";
import Overview from "./pages/Overview";
import Settings from "./pages/Settings";
import Properties from "./pages/Properties";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <AuthProvider>

    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route
          path="/"
          element={
            <DashboardLayout>
              <Overview />
            </DashboardLayout>
          }
        />
                <Route
          path="/settings"
          element={
            <DashboardLayout>
              <Settings />
            </DashboardLayout>
          }
        />


                <Route
          path="/properties"
          element={
            <DashboardLayout>
              <Properties />
            </DashboardLayout>
          }
        />
      </Route>



      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>     
    </AuthProvider>
  );
}