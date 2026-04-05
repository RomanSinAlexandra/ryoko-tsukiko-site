import styles from './PostCard.module.css';

const PostCard = ({ title, body, image }) => {
  return (
    <div className={styles.card}>
      {image && (
        <img src={image} alt={title} className={styles.image} />
      )}

      <h3 className={styles.title}>{title}</h3>

      <p className={styles.body}>
        {body?.slice(0, 100)}...
      </p>

      <button className={styles.button}>Детальніше</button>
    </div>
  );
};

export default PostCard;