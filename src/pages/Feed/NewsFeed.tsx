import { useFetch } from "../../components/hooks/useFetch";
import PostCard from "../PostCard/PostCard";
import { Drink, DrinksResponse } from "../../types";

const NewsFeed = () => {
  const { data, isLoading, error } = useFetch<DrinksResponse>(
    "https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a"
  );

  if (isLoading) return <div className="spinner">Завантаження коктейлів...</div>;
  if (error) return <div className="error-message">Сталася помилка: {error}</div>;

  const drinks: Drink[] = data?.drinks || [];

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