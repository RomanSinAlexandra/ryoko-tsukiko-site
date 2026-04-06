import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

// Тип поста
interface Post {
  id: number;
  userId?: number;
  title: string;
  body: string;
}

const PostDetails = () => {
  const { postId } = useParams<{ postId: string }>();
  const [post, setPost] = useState<Post | null>(null);

  // Пример searchQuery, пока просто пустая строка
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Моковые данные для списка постов
  const postsData: Post[] = [
    { id: 1, title: "Вивчення React Router", body: "Контент поста 1" },
    { id: 2, title: "Новини JavaScript", body: "Контент поста 2" },
    { id: 3, title: "Що нового у Vite", body: "Контент поста 3" },
  ];

  const filteredPosts = postsData.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (!postId) return;

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((res) => res.json())
      .then((data: Post) => setPost(data))
      .catch((err) => console.error(err));
  }, [postId]);

  if (!post) return <p>Завантаження поста #{postId}...</p>;

  return (
    <div>
      <div className="posts-list">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((p) => <p key={p.id}>{p.title}</p>)
        ) : (
          <p>За вашим запитом "{searchQuery}" нічого не знайдено.</p>
        )}
      </div>

      <Link to="/">&larr; Назад до списку</Link>

      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
};

export default PostDetails;