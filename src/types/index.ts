export interface User {
  id: number;
  name: string;
  email: string;
  // Поля, які ми можемо отримати з API JSONPlaceholder
  username?: string;
  phone?: string;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface Drink {
  idDrink: string;
  strDrink: string;
  strInstructions: string;
  strDrinkThumb: string;
}

export interface DrinksResponse {
  drinks: Drink[];
}