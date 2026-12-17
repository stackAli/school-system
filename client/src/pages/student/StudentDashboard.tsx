import { useState } from "react";
import { Link } from "react-router";
import { api } from "../../lib/api";
import { errorMessage, useApi } from "../../hooks/useApi";
import { btnDanger, btnPrimary, Empty, ErrorBox, formatDate, Loading, PageHeader } from "../../components/ui";
import type { MyRegistration } from "../../types";

export default function StudentDashboard() {
  const { data, loading, error, reload } = useApi<{ registrations: MyRegistration[] }>("/registrations/me");
  const [actionError, setActionError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  async function cancel(r: MyRegistration) {
    if (!confirm(`Cancel your registration for ${r.code}?`)) return;
    setBusyId(r.id);
    setActionError("");
    try {
      await api(`/registrations/${r.id}`, { method: "DELETE" });
      reload();
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      <PageHeader
        title="My courses"
        subtitle="Courses you're registered for"
        action={<Link to="/student/courses" className={btnPrimary}>Browse courses</Link>}
      />
      <ErrorBox message={error || actionError} />
      {loading ? (
        <Loading />
      ) : !data?.registrations.length ? (
        <Empty text="You haven't registered for any courses yet." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {data.registrations.map((r) => (
            <div key={r.id} className="rounded-xl border bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-blue-600">{r.code}</p>
              <h2 className="text-lg font-semibold">{r.title}</h2>
              {r.description && <p className="mt-1 text-sm text-gray-500">{r.description}</p>}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-gray-500">Registered {formatDate(r.registered_at)}</span>
                <button className={btnDanger} disabled={busyId === r.id} onClick={() => cancel(r)}>
                  {busyId === r.id ? "Cancelling..." : "Cancel"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
