import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Ласкаво просимо!</h1>

      <p className={styles.subtitle}>
        Це головна сторінка твого застосунку
      </p>

      <div className={styles.links}>
        <Link to="/feed" className={styles.card}>
          Стрічка
        </Link>

        <Link to="/profile" className={styles.card}>
          Профіль
        </Link>
      </div>
    </div>
  );
};

export default Home;