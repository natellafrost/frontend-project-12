import { useMutation, useQueryClient } from '@tanstack/react-query'

import {
  createChannel,
  deleteChannel,
  updateChannel,
} from '../api/index.js'
import useAuthStore from '../store/auth.js'
import useUiStore from '../store/ui.js'
import { removeChannel, upsertChannel } from '../utils/channels.js'

export const useCreateChannel = () => {
  const queryClient = useQueryClient()
  const token = useAuthStore((state) => state.token)

  return useMutation({
    mutationFn: (name) => createChannel(token, { name }),
    onSuccess: (channel) => {
      upsertChannel(queryClient, channel)
      // Создатель канала сразу перемещается в новый канал
      useUiStore.getState().setCurrentChannelId(channel.id)
    },
  })
}

export const useRenameChannel = () => {
  const queryClient = useQueryClient()
  const token = useAuthStore((state) => state.token)

  return useMutation({
    mutationFn: ({ channelId, name }) =>
      updateChannel(token, channelId, { name }),
    onSuccess: (channel) => {
      upsertChannel(queryClient, channel)
    },
  })
}

export const useDeleteChannel = () => {
  const queryClient = useQueryClient()
  const token = useAuthStore((state) => state.token)

  return useMutation({
    mutationFn: (channelId) => deleteChannel(token, channelId),
    onSuccess: (_data, channelId) => {
      removeChannel(queryClient, channelId)
    },
  })
}
