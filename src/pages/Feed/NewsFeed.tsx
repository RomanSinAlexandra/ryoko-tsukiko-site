import { useStore } from "../../store/useStore";

const NewsFeed = () => {
  const { posts, searchQuery, setSearchQuery } = useStore((state) => ({
    posts: state.posts,
    searchQuery: state.searchQuery,
    setSearchQuery: state.setSearchQuery,
  }));

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Пошук..."
      />

      {filteredPosts.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  );
};

export default NewsFeed;