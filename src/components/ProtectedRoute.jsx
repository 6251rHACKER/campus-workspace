import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

// Only signed-in, email-verified @ac.bd users may see nested routes.
export default function ProtectedRoute() {
  const { loading, isAllowed } = useAuth();
  const location = useLocation();

  if (loading) return <p className="py-20 text-center text-muted-foreground">Checking your session…</p>;
  if (!isAllowed) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}
