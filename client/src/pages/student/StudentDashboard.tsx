import { useAuth } from "../../context/AuthContext";

export default function StudentDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-2">
      <h1 className="text-3xl font-bold">My courses</h1>
      <p className="text-gray-500">Welcome, {user?.name}. Your courses will appear here in Phase 8.</p>
    </div>
  );
}