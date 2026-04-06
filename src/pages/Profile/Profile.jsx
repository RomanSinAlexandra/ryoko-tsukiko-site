import { Link, Outlet } from 'react-router-dom';
import styles from './Profile.module.css';

const Profile = () => {
  return (
    <div className={styles.profileLayout}>
      <aside className={styles.sidebar}>
        <h3>Мій акаунт</h3>

        <Link to="">Інформація</Link>
        <Link to="settings">Налаштування</Link>
      </aside>
      

      <div className={styles.content}>
        
        <Outlet />
      </div>
    </div>
  );
};

export default Profile;