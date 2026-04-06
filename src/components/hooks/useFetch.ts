import { useState, useEffect } from "react";

export const useFetch = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const abortController = new AbortController();
    let isMounted = true;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error(`Помилка: ${response.status}`);
        }

        const result = (await response.json()) as T;

        if (isMounted) {
          setData(result);
        }
      } catch (err: unknown) {
        if (!isMounted) return;

        if (err instanceof Error) {
          if (err.name !== "AbortError") {
            setError(err.message);
            setData(null); // 🔥 очищаем данные при ошибке
          }
        } else {
          setError("Невідома помилка");
          setData(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
      abortController.abort();
    };
  }, [url]);

  return { data, isLoading, error };
};