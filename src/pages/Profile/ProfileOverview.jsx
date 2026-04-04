import styles from './Profile.module.css';

const ProfileOverview = () => {
  return (
    <div className={styles.section}>
      <h2>Інформація про користувача</h2>

      <div className={styles.infoBlock}>
        <p><strong>Ім'я:</strong> Ryoko Tsukiko</p>
        <p><strong>Email:</strong> ryoko@example.com</p>
        <p><strong>Статус:</strong> Активний користувач</p>
      </div>
    </div>
  );
};

export default ProfileOverview;