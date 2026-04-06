// src/components/molecules/Post/Post.tsx
import Button from "../../atoms/Button/Button"; // Из Лаб 1
import Card from "../Card/Card"; // Из Лаб 1
import styles from "./Post.module.css";

interface PostProps {
  author: string;
  content: string;
  date: string;
  avatar: string;
}

const Post = ({ author, content, date, avatar }: PostProps) => {
  return (
    <Card>
      <div className={styles.header}>
        <img src={avatar} alt="avatar" className={styles.avatar} />
        <div className={styles.info}>
          <span className={styles.author}>{author}</span>
          <span className={styles.date}>{date}</span>
        </div>
      </div>
      <p className={styles.content}>{content}</p>
      <div className={styles.actions}>
        {/* Используем кнопку с Лаб 1 */}
        <Button variant="secondary">Лайк</Button>
        <Button variant="primary">Комментировать</Button>
      </div>
    </Card>
  );
};

export default Post;