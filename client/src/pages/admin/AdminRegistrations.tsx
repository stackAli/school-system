import { useApi } from "../../hooks/useApi";
import { Card, Empty, ErrorBox, formatDate, Loading, PageHeader, td, th } from "../../components/ui";
import type { AdminRegistration } from "../../types";

export default function AdminRegistrations() {
  const { data, loading, error } = useApi<{ registrations: AdminRegistration[] }>("/registrations");

  return (
    <>
      <PageHeader title="Registrations" subtitle="Who signed up for what" />
      <ErrorBox message={error} />
      {loading ? (
        <Loading />
      ) : !data?.registrations.length ? (
        <Empty text="No registrations yet." />
      ) : (
        <Card>
          <table className="w-full">
            <thead className="border-b bg-gray-50">
              <tr><th className={th}>Student</th><th className={th}>Course</th><th className={th}>Date</th></tr>
            </thead>
            <tbody className="divide-y">
              {data.registrations.map((r) => (
                <tr key={r.id}>
                  <td className={td}>
                    <p className="font-medium">{r.student_name}</p>
                    <p className="text-xs text-gray-500">{r.student_email}</p>
                  </td>
                  <td className={td}>
                    <span className="font-medium">{r.course_code}</span> {r.course_title}
                  </td>
                  <td className={td}>{formatDate(r.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </>
  );
}
