import { useState } from "react";
import { api } from "../../lib/api";
import { errorMessage, useApi } from "../../hooks/useApi";
import { btnPrimary, Empty, ErrorBox, Loading, PageHeader } from "../../components/ui";
import type { Course } from "../../types";

export default function StudentCourses() {
  const { data, loading, error, reload } = useApi<{ courses: Course[] }>("/courses");
  const [actionError, setActionError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  async function register(c: Course) {
    setBusyId(c.id);
    setActionError("");
    try {
      await api("/registrations", { method: "POST", body: { courseId: c.id } });
      reload();
    } catch (err) {
      setActionError(errorMessage(err));
      reload();
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      <PageHeader title="Browse courses" subtitle="Register for the courses you want to take" />
      <ErrorBox message={error || actionError} />
      {loading && !data ? (
        <Loading />
      ) : !data?.courses.length ? (
        <Empty text="No courses are available yet." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.courses.map((c) => {
            const left = c.capacity - c.seats_taken;
            const full = left <= 0;
            return (
              <div key={c.id} className="flex flex-col rounded-xl border bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-blue-600">{c.code}</p>
                <h2 className="text-lg font-semibold">{c.title}</h2>
                {c.description && <p className="mt-1 flex-1 text-sm text-gray-500">{c.description}</p>}
                <p className={`mt-3 text-sm ${full ? "text-red-600" : "text-gray-600"}`}>
                  {full ? "Full" : `${left} of ${c.capacity} seats left`}
                </p>
                <div className="mt-4">
                  {c.is_registered ? (
                    <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">Registered</span>
                  ) : (
                    <button className={btnPrimary} disabled={full || busyId === c.id} onClick={() => register(c)}>
                      {busyId === c.id ? "Registering..." : full ? "Full" : "Register"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
