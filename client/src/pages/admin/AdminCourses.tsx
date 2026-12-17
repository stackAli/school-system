import { useState, type FormEvent } from "react";
import { api } from "../../lib/api";
import { errorMessage, useApi } from "../../hooks/useApi";
import { btnDanger, btnGhost, btnPrimary, Card, Empty, ErrorBox, input, Loading, PageHeader, td, th } from "../../components/ui";
import type { Course } from "../../types";

type FormState = { id: number | null; code: string; title: string; description: string; capacity: string };
const emptyForm: FormState = { id: null, code: "", title: "", description: "", capacity: "30" };

export default function AdminCourses() {
  const { data, loading, error, reload } = useApi<{ courses: Course[] }>("/courses");
  const [form, setForm] = useState<FormState | null>(null);
  const [actionError, setActionError] = useState("");
  const [saving, setSaving] = useState(false);

  function edit(c: Course) {
    setActionError("");
    setForm({ id: c.id, code: c.code, title: c.title, description: c.description ?? "", capacity: String(c.capacity) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setActionError("");
    const body = { code: form.code, title: form.title, description: form.description, capacity: Number(form.capacity) };
    try {
      if (form.id) await api(`/courses/${form.id}`, { method: "PUT", body });
      else await api("/courses", { method: "POST", body });
      setForm(null);
      reload();
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function remove(c: Course) {
    if (!confirm(`Delete ${c.code}? This also removes its ${c.seats_taken} registration(s).`)) return;
    setActionError("");
    try {
      await api(`/courses/${c.id}`, { method: "DELETE" });
      reload();
    } catch (err) {
      setActionError(errorMessage(err));
    }
  }

  const set = (key: keyof FormState) => (e: { target: { value: string } }) =>
    setForm((f) => (f ? { ...f, [key]: e.target.value } : f));

  return (
    <>
      <PageHeader
        title="Courses"
        subtitle="Create, edit and remove courses"
        action={!form && <button className={btnPrimary} onClick={() => { setActionError(""); setForm(emptyForm); }}>+ New course</button>}
      />
      <ErrorBox message={error || actionError} />

      {form && (
        <form onSubmit={save} className="mb-6 grid gap-3 rounded-xl border bg-white p-4 shadow-sm sm:grid-cols-2 sm:p-6">
          <h2 className="text-lg font-semibold sm:col-span-2">{form.id ? "Edit course" : "New course"}</h2>
          <input className={input} placeholder="Code (e.g. CS101)" required value={form.code} onChange={set("code")} />
          <input className={input} placeholder="Capacity" type="number" min={1} required value={form.capacity} onChange={set("capacity")} />
          <input className={`${input} sm:col-span-2`} placeholder="Title" required minLength={3} value={form.title} onChange={set("title")} />
          <textarea className={`${input} sm:col-span-2`} placeholder="Description (optional)" rows={3} value={form.description} onChange={set("description")} />
          <div className="flex gap-2 sm:col-span-2">
            <button className={`${btnPrimary} flex-1 sm:flex-none`} disabled={saving}>{saving ? "Saving..." : "Save"}</button>
            <button type="button" className={`${btnGhost} flex-1 sm:flex-none`} onClick={() => setForm(null)}>Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <Loading />
      ) : !data?.courses.length ? (
        <Empty text="No courses yet. Create the first one." />
      ) : (
        <>
          {/* Phones: one card per course */}
          <div className="space-y-3 md:hidden">
            {data.courses.map((c) => (
              <div key={c.id} className="rounded-xl border bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-blue-600">{c.code}</p>
                    <p className="font-medium break-words">{c.title}</p>
                  </div>
                  <span className="whitespace-nowrap text-sm text-gray-500">
                    {c.seats_taken} / {c.capacity}
                  </span>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className={`${btnGhost} flex-1`} onClick={() => edit(c)}>Edit</button>
                  <button className={`${btnDanger} flex-1`} onClick={() => remove(c)}>Delete</button>
                </div>
              </div>
            ))}
          </div>

          {/* Tablets and up: the table */}
          <div className="hidden md:block">
            <Card>
              <table className="w-full">
                <thead className="border-b bg-gray-50">
                  <tr><th className={th}>Code</th><th className={th}>Title</th><th className={th}>Seats</th><th className={th}></th></tr>
                </thead>
                <tbody className="divide-y">
                  {data.courses.map((c) => (
                    <tr key={c.id}>
                      <td className={`${td} font-medium`}>{c.code}</td>
                      <td className={td}>{c.title}</td>
                      <td className={`${td} whitespace-nowrap`}>{c.seats_taken} / {c.capacity}</td>
                      <td className={`${td} space-x-2 whitespace-nowrap text-right`}>
                        <button className={btnGhost} onClick={() => edit(c)}>Edit</button>
                        <button className={btnDanger} onClick={() => remove(c)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        </>
      )}
    </>
  );
}
