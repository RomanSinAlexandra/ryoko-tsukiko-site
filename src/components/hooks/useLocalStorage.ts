import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  // Ініціалізація значення з localStorage або з initialValue
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.warn(`Помилка при читанні localStorage ключа "${key}":`, error);
      return initialValue;
    }
  });

  // Коли змінюється storedValue, зберігаємо його в localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Помилка при записі localStorage ключа "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}