1.
export interface User {
  id: number;
  name: string;
  email: string;
  // Поля, які ми можемо отримати з API JSONPlaceholder
  username?: string;
  phone?: string;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface Drink {
  idDrink: string;
  strDrink: string;
  strInstructions: string;
  strDrinkThumb: string;
}

export interface DrinksResponse {
  drinks: Drink[];
}

2.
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

3.
interface PostCardProps {
  title: string;
  body: string;
  image?: string; // необязательное поле
}

const PostCard = ({ title, body, image }: PostCardProps) => {
  return (
    <div className="post-card">
      {image && <img src={image} alt={title} />}
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
};

export default PostCard;