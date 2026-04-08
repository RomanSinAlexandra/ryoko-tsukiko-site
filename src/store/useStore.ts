import { create } from "zustand";

type Post = {
  id: number;
  title: string;
};

type Store = {
  posts: Post[];
  searchQuery: string;

  setPosts: (posts: Post[]) => void;
  setSearchQuery: (query: string) => void;
};

export const useStore = create<Store>((set) => ({
  posts: [],
  searchQuery: "",

  setPosts: (posts) => set({ posts }),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));