import { useState, useEffect, ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";
import PostCard from "../PostCard/PostCard";

interface Post {
  id: number;
  title: string;
  category: string;
  content: string;
  date: string; // ISO рядок дати
  image?: string;
}

const postsData: Post[] = [
  { id: 1, title: "React Basics", category: "React", content: "Контент 1", date: "2023-04-01", image: "" },
  { id: 2, title: "JavaScript Tips", category: "JS", content: "Контент 2", date: "2023-03-20", image: "" },
  { id: 3, title: "Vite & Build Tools", category: "Vite", content: "Контент 3", date: "2023-04-05", image: "" },
  { id: 4, title: "Advanced React Patterns", category: "React", content: "Контент 4", date: "2023-03-30", image: "" },
];

const NewsFeed = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get("query") || "");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">((
    searchParams.get("sort") as "asc" | "desc"
  ) || "asc");

  // Оновлення URL при зміні searchQuery або sortOrder
  useEffect(() => {
    const params: Record<string, string> = {};
    if (searchQuery) params.query = searchQuery;
    if (sortOrder) params.sort = sortOrder;
    setSearchParams(params);
  }, [searchQuery, sortOrder, setSearchParams]);

  // Фільтрація по пошуковому рядку
  const filteredPosts = postsData.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Сортування після фільтрації
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortOrder === "asc") return a.title.localeCompare(b.title);
    else return b.title.localeCompare(a.title);
  });

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSortOrder(e.target.value as "asc" | "desc");
  };

  return (
    <div>
      <h2>📰 Стрічка новин</h2>

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Пошук..."
          value={searchQuery}
          onChange={handleSearchChange}
          style={{ marginRight: "1rem" }}
        />

        <select value={sortOrder} onChange={handleSortChange}>
          <option value="asc">Від А до Я</option>
          <option value="desc">Від Я до А</option>
        </select>
      </div>

      <div className="posts-grid">
        {sortedPosts.length > 0 ? (
          sortedPosts.map(post => (
            <PostCard
              key={post.id}
              title={post.title}
              body={post.content}
              image={post.image}
            />
          ))
        ) : (
          <p>Нічого не знайдено за вашим запитом "{searchQuery}"</p>
        )}
      </div>
    </div>
  );
};

export default NewsFeed;