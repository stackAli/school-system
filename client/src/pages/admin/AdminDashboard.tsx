import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { useApi } from "../../hooks/useApi";
import { ErrorBox, Loading, PageHeader } from "../../components/ui";
import type { Stats } from "../../types";

export default function AdminDashboard() {
  const { user } = useAuth();
  const { data, loading, error } = useApi<{ stats: Stats }>("/users/stats");

  const cards = data
    ? [
        { label: "Students", value: data.stats.students, to: "/admin/students" },
        { label: "Courses", value: data.stats.courses, to: "/admin/courses" },
        { label: "Registrations", value: data.stats.registrations, to: "/admin/registrations" },
      ]
    : [];

  return (
    <>
      <PageHeader title="Dashboard" subtitle={`Welcome back, ${user?.name}`} />
      <ErrorBox message={error} />
      {loading ? (
        <Loading />
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          {cards.map((c) => (
            <Link key={c.label} to={c.to} className="rounded-xl border bg-white p-6 shadow-sm hover:border-blue-400">
              <p className="text-sm text-gray-500">{c.label}</p>
              <p className="mt-2 text-4xl font-bold">{c.value}</p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
