import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      username: null,
      setAuth: ({ token, username }) => set({ token, username }),
      logout: () => set({ token: null, username: null }),
    }),
    {
      name: 'hexlet-chat-auth',
    },
  ),
)

export default useAuthStore
