
// Або використовуйте імпорт інтерфейсу, або оголосіть Props прямо тут
interface PostCardProps {
  title: string;
  body: string;
  // Наприклад, опціональний параметр для виділення карточки
  isHighlighted?: boolean;
  onReadMore?: (id: number) => void;
}

// src/components/PostCard/PostCard.tsx
interface PostCardProps {
  title: string;
  body: string;
  image?: string; // добавляем необязательное поле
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