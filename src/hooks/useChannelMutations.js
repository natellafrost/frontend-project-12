import { useMutation, useQueryClient } from '@tanstack/react-query'
import { notifications } from '@mantine/notifications'
import { useTranslation } from 'react-i18next'

import {
  createChannel,
  deleteChannel,
  updateChannel,
} from '../api/index.js'
import useAuthStore from '../store/auth.js'
import { useUiStoreApi } from '../store/ui.js'
import { removeChannel, upsertChannel } from '../utils/channels.js'

export const useCreateChannel = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const token = useAuthStore((state) => state.token)
  const uiStore = useUiStoreApi()

  return useMutation({
    mutationFn: (name) => createChannel(token, { name }),
    onSuccess: (channel) => {
      upsertChannel(queryClient, channel)
      // Создатель канала сразу перемещается в новый канал
      uiStore.getState().setCurrentChannelId(channel.id)
      notifications.show({
        color: 'green',
        title: t('notifications.channelCreatedTitle'),
        message: t('notifications.channelCreatedMessage', {
          name: channel.name,
        }),
      })
    },
  })
}

export const useRenameChannel = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const token = useAuthStore((state) => state.token)

  return useMutation({
    mutationFn: ({ channelId, name }) =>
      updateChannel(token, channelId, { name }),
    onSuccess: (channel) => {
      upsertChannel(queryClient, channel)
      notifications.show({
        color: 'green',
        title: t('notifications.channelRenamedTitle'),
        message: t('notifications.channelRenamedMessage', {
          name: channel.name,
        }),
      })
    },
  })
}

export const useDeleteChannel = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const token = useAuthStore((state) => state.token)
  const uiStore = useUiStoreApi()

  return useMutation({
    mutationFn: (channelId) => deleteChannel(token, channelId),
    onMutate: (channelId) => {
      const channels = queryClient.getQueryData(['channels']) ?? []
      const channel = channels.find((item) => item.id === channelId)
      return { name: channel?.name ?? '' }
    },
    onSuccess: (_data, channelId, context) => {
      removeChannel(queryClient, channelId, uiStore)
      notifications.show({
        color: 'green',
        title: t('notifications.channelDeletedTitle'),
        message: t('notifications.channelDeletedMessage', {
          name: context?.name ?? '',
        }),
      })
    },
  })
}
