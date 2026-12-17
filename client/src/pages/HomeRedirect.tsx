import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { homePathFor } from "../lib/routes";
import Spinner from "../components/Spinner";

export default function HomeRedirect() {
  const { user, loading } = useAuth();

  if (loading) return <Spinner />;
  return <Navigate to={user ? homePathFor(user.role) : "/login"} replace />;
}