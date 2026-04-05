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