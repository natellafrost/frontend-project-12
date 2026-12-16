import { createContext, useContext } from 'react'
import { createStore, useStore } from 'zustand'

export const createAuthStore = () =>
  createStore((set) => ({
    token: null,
    username: null,
    setAuth: ({ token, username }) => set({ token, username }),
    logout: () => set({ token: null, username: null }),
  }))

export const AuthStoreContext = createContext(null)

export const useAuthStoreApi = () => {
  const store = useContext(AuthStoreContext)
  if (!store) {
    throw new Error('AuthStoreProvider is missing')
  }
  return store
}

export const useAuthStore = (selector) => useStore(useAuthStoreApi(), selector)

export default useAuthStore
