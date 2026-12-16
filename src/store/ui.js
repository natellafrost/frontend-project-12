import { createContext, useContext } from 'react'
import { createStore, useStore } from 'zustand'

export const createUiStore = () =>
  createStore((set) => ({
    currentChannelId: null,
    setCurrentChannelId: (channelId) => set({ currentChannelId: channelId }),
    modal: null,
    openModal: (modal) => set({ modal }),
    closeModal: () => set({ modal: null }),
  }))

export const UiStoreContext = createContext(null)

export const useUiStoreApi = () => {
  const store = useContext(UiStoreContext)
  if (!store) {
    throw new Error('UiStoreProvider is missing')
  }
  return store
}

export const useUiStore = (selector) => useStore(useUiStoreApi(), selector)

export default useUiStore
