import { useState } from 'react';
import styles from './Profile.module.css';

const ProfileSettings = () => {
  const [name, setName] = useState<string>('Ryoko Tsukiko');
  const [email, setEmail] = useState<string>('ryoko@example.com');

  // Типизируем e
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setName(e.target.value)
            }
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEmail(e.target.value)
            }
          />
        </label>

        <button type="submit">Зберегти</button>
      </form>
    </div>
  );
};

export default ProfileSettings;