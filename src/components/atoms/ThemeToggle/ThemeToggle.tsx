import { useLocalStorage } from "../../hooks/useLocalStorage";
import styles from "./ThemeToggle.module.css";

const ThemeToggle = () => {
  const [theme, setTheme] = useLocalStorage<"light" | "dark">("theme", "light");

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <div className={styles.wrapper}>
      <button onClick={toggleTheme}>
        Поточна тема: {theme === "light" ? "🌞 День" : "🌙 Ніч"}
      </button>
    </div>
  );
};

export default ThemeToggle;