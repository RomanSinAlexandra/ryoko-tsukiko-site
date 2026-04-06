import { useState, useMemo, useCallback } from "react";
import ActivityItem from "../../components/ActivityItem"; // обов'язково імпортуй свій компонент

// Дуже важка функція
const generateHeavyAnalytics = (num: number): number => {
  console.log("Запуск важких обчислень...");
  let result = 0;
  for (let i = 0; i < 1000000000; i++) {
    result += num;
  }
  return result;
};

const NewsFeed = () => {
  const [inputValue, setInputValue] = useState<string>("");
  const [analyticsNumber, setAnalyticsNumber] = useState<number>(1);

  // Типізуємо параметр id як number
  const handleLike = useCallback((id: number) => {
    console.log("Liked", id);
  }, []);

  // Використовуємо useMemo, щоб не перераховувати при кожному рендері
  const analyticsResult = useMemo(() => {
    return generateHeavyAnalytics(analyticsNumber);
  }, [analyticsNumber]);

  return (
    <div>
      <h1>Стрічка новин</h1>
      <p>Результат аналітики: {analyticsResult}</p>

      <input
        placeholder="Пошук (друкуйте повільно)..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      {/* Використовуємо ActivityItem без крапки з комою */}
      <ActivityItem title="Пост" onLike={() => handleLike(1)} />
    </div>
  );
};

export default NewsFeed;