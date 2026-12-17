import { useAuth } from "../../context/AuthContext";

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-2">
      <h1 className="text-3xl font-bold">Admin dashboard</h1>
      <p className="text-gray-500">Welcome, {user?.name}. Stats and management pages come in Phase 8.</p>
    </div>
  );
}