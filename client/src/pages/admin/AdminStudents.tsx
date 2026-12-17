import { useState } from "react";
import { api } from "../../lib/api";
import { errorMessage, useApi } from "../../hooks/useApi";
import { btnDanger, Card, Empty, ErrorBox, formatDate, Loading, PageHeader, td, th } from "../../components/ui";
import type { Student } from "../../types";

export default function AdminStudents() {
  const { data, loading, error, reload } = useApi<{ students: Student[] }>("/users/students");
  const [actionError, setActionError] = useState("");

  async function remove(s: Student) {
    if (!confirm(`Remove ${s.name}? Their ${s.course_count} registration(s) will be deleted too.`)) return;
    setActionError("");
    try {
      await api(`/users/students/${s.id}`, { method: "DELETE" });
      reload();
    } catch (err) {
      setActionError(errorMessage(err));
    }
  }

  return (
    <>
      <PageHeader title="Students" subtitle={data ? `${data.students.length} registered` : undefined} />
      <ErrorBox message={error || actionError} />
      {loading ? (
        <Loading />
      ) : !data?.students.length ? (
        <Empty text="No students have signed up yet." />
      ) : (
        <Card>
          <table className="w-full">
            <thead className="border-b bg-gray-50">
              <tr><th className={th}>Name</th><th className={th}>Email</th><th className={th}>Courses</th><th className={th}>Joined</th><th className={th}></th></tr>
            </thead>
            <tbody className="divide-y">
              {data.students.map((s) => (
                <tr key={s.id}>
                  <td className={`${td} font-medium`}>{s.name}</td>
                  <td className={td}>{s.email}</td>
                  <td className={td}>{s.course_count}</td>
                  <td className={td}>{formatDate(s.created_at)}</td>
                  <td className={`${td} text-right`}>
                    <button className={btnDanger} onClick={() => remove(s)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </>
  );
}
