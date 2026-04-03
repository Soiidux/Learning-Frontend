import {create} from 'zustand';

interface AppStore {
  //Auth slice
  user: null | { id: string; name: string };
  login: (user: { id: string; name: string }) => void;
  logout: () => void;
  
  //UI Slice
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  //Auth slice
  user: null,
  login: (user) => set({user}),
  logout: () => set({ user: null }),
  
  //UI Slice
  theme: 'light',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }))
}));