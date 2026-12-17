import { useEffect, useState } from "react";
import { api, ApiError } from "./lib/api";

type Health = { ok: boolean; databaseTime: string };

export default function App() {
  const [health, setHealth] = useState<Health | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Health>("/health")
      .then(setHealth)
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "Could not reach the server")
      );
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow">
        <h1 className="text-2xl font-bold">School System</h1>
        <p className="mt-1 text-gray-500">Frontend connection check</p>

        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-3 text-red-700">{error}</p>
        )}

        {!error && !health && <p className="mt-6 text-gray-500">Checking API...</p>}

        {health && (
          <div className="mt-6 rounded-lg bg-green-50 p-3 text-green-800">
            <p className="font-semibold">API and database connected</p>
            <p className="text-sm">
              Database time: {new Date(health.databaseTime).toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}