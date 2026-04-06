import React from "react";
import useWindowSize from "../../components/hooks/useWindowSize";

const NewsFeed = () => {
  // Викликаємо наш кастомний хук. Він поверне об'єкт із width та height
  const { width } = useWindowSize();

  // Визначаємо, чи екран мобільний
  const isMobile = width < 768;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Стрічка Новин</h2>

      {/* Умовний рендеринг: показуємо банер тільки на мобільних пристроях */}
      {isMobile && (
        <div
          style={{
            background: "#ffe4e1",
            padding: "10px",
            marginBottom: "15px",
          }}
        >
          📱 Ви переглядаєте мобільну версію
        </div>
      )}

      {/* Адаптивна сітка CSS (inline для прикладу) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {/* ...тут рендер карток постів... */}
      </div>
    </div>
  );
};

export default NewsFeed;