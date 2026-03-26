import { create } from "zustand";

interface FormStore {
  title: string;
  setTitle: (title: string) => void;
}

export const useFormStore = create<FormStore>((set) => ({
  title: "",
  setTitle: (title) => set({ title }),
}));
