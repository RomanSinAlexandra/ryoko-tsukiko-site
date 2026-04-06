import { NavLink, Outlet } from 'react-router-dom';
import styles from './MainLayout.module.css';
import { useLocalStorage } from "../../hooks/useLocalStorage";
import ThemeToggle from "../../atoms/ThemeToggle/ThemeToggle";

const MainLayout = () => {
  const [theme] = useLocalStorage<"light" | "dark">("theme", "light");
  // Типизируем параметр явно
  const getActiveClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <div className={styles.wrapper}>
      <div className={`app-wrapper ${theme}`}>
      <nav>{/* навігація */}</nav>
      <ThemeToggle />
      <main>{/* Outlet */}</main>
    </div>
      <nav className={styles.navbar}>
        <NavLink to="/" className={getActiveClass} end>
          Головна
        </NavLink>
        <NavLink to="/feed" className={getActiveClass}>
          Стрічка
        </NavLink>
        <NavLink to="/profile" className={getActiveClass}>
          Профіль
        </NavLink>
      </nav>

      <main className={styles.mainContent}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        Розроблено в рамках лабораторної роботи №4
      </footer>
    </div>
  );
};

export default MainLayout;