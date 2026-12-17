import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "../lib/api";

// Loads data from the API and gives back { data, loading, error, reload }
export function useApi<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setData(await api<T>(path));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, loading, error, reload };
}

export const errorMessage = (err: unknown) =>
  err instanceof ApiError ? err.message : "Something went wrong";
