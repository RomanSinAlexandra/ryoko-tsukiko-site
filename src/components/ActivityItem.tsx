import React from "react";

// Визначаємо інтерфейс пропсів
interface ActivityItemProps {
  title: string;
  onLike: () => void; // функція без аргументів, яка нічого не повертає
}

const ActivityItem: React.FC<ActivityItemProps> = ({ title, onLike }) => {
  // Лог, який показує, що компонент перемальовується
  console.log(`ActivityItem (${title}) відрендерився!`);

  return (
    <div>
      {title} <button onClick={onLike}>Like</button>
    </div>
  );
};

export default ActivityItem;