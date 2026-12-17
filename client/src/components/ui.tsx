import type { ReactNode } from "react";

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-gray-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function ErrorBox({ message }: { message: string }) {
  if (!message) return null;
  return <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>;
}

export function Loading() {
  return <p className="py-10 text-center text-gray-500">Loading...</p>;
}

export function Empty({ text }: { text: string }) {
  return <p className="rounded-xl border border-dashed bg-white py-10 text-center text-gray-500">{text}</p>;
}

export function Card({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">{children}</div>;
}

export const th = "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500";
export const td = "px-4 py-3 text-sm";
export const btn = "rounded-lg px-3 py-1.5 text-sm font-medium disabled:opacity-50";
export const btnPrimary = `${btn} bg-blue-600 text-white hover:bg-blue-700`;
export const btnDanger = `${btn} border border-red-200 text-red-700 hover:bg-red-50`;
export const btnGhost = `${btn} border hover:bg-gray-50`;
export const input = "w-full rounded-lg border px-3 py-2";

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
