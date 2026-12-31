import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AdminLayout from "./layouts/AdminLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TradeCategories from "./pages/TradeCategories";
import TradeListings from "./pages/TradeListings";
import MarketCategories from "./pages/MarketCategories";
import MarketListings from "./pages/MarketListings";
import Users from "./pages/Users";
import Schemes from "./pages/Schemes";

function ProtectedRoute({ children }) {
  const { isAuthed, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-cream text-mute">
        Loading…
      </div>
    );
  }
  return isAuthed ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="trade" element={<TradeCategories />} />
        <Route path="trade-listings" element={<TradeListings />} />
        <Route path="market" element={<MarketCategories />} />
        <Route path="market-listings" element={<MarketListings />} />
        <Route path="users" element={<Users />} />
        <Route path="schemes" element={<Schemes />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
