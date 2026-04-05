1.

import { useState, useEffect } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // AbortController для скасування запиту,
    // якщо компонент розмонтовується (захист від витоку пам'яті)
    const abortController = new AbortController();

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(url, { signal: abortController.signal });
        if (!response.ok) {
          throw new Error(`Помилка HTTP: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
        setError(null);
      } catch (err) {
        if (err.name === "AbortError") {
          console.log("Запит скасовано");
        } else {
          setError(err.message);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();

    // Функція очищення (cleanup)
    return () => {
      abortController.abort();
    };
  }, [url]);

  return { data, isLoading, error };
};


2.
import React from "react";
import { useFetch } from "../../components/hooks/useFetch";
import PostCard from "../PostCard/PostCard";

const NewsFeed = () => {
  const {
    data,
    isLoading,
    error,
  } = useFetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a");

  // 1. Loading
  if (isLoading) {
    return <div className="spinner">Завантаження коктейлів...</div>;
  }

  // 2. Error
  if (error) {
    return <div className="error-message">Сталася помилка: {error}</div>;
  }

  // 3. Данные API
  const drinks = data?.drinks || [];

  return (
    <div className="news-feed">
      <h2>🍹 Коктейлі</h2>

      <div className="posts-grid">
        {drinks.slice(0, 10).map((drink) => (
          <PostCard
            key={drink.idDrink}
            title={drink.strDrink}
            body={drink.strInstructions}
            image={drink.strDrinkThumb}
          />
        ))}
      </div>
    </div>
  );
};

export default NewsFeed;