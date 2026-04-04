import { useState } from 'react';
import styles from './Profile.module.css';

const ProfileSettings = () => {
  const [name, setName] = useState('Ryoko Tsukiko');
  const [email, setEmail] = useState('ryoko@example.com');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Зміни збережено!');
  };

  return (
    <div className={styles.section}>
      <h2>Налаштування профілю</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label>
          Ім'я:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <button type="submit">Зберегти</button>
      </form>
    </div>
  );
};

export default ProfileSettings;