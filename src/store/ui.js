import { create } from 'zustand'

const useUiStore = create((set) => ({
  currentChannelId: null,
  setCurrentChannelId: (channelId) => set({ currentChannelId: channelId }),
  modal: null,
  openModal: (modal) => set({ modal }),
  closeModal: () => set({ modal: null }),
}))

export default useUiStore
