import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";
import { homePathFor } from "../lib/routes";
import Spinner from "./Spinner";

export default function GuestRoute() {
  const { user, loading } = useAuth();

  if (loading) return <Spinner />;
  if (user) return <Navigate to={homePathFor(user.role)} replace />;

  return <Outlet />;
}
