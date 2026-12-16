import { useMutation, useQueryClient } from '@tanstack/react-query'
import { notifications } from '@mantine/notifications'
import { useTranslation } from 'react-i18next'

import { createMessage } from '../api/index.js'
import useAuthStore from '../store/auth.js'

const useSendMessage = () => {
  const queryClient = useQueryClient()
  const token = useAuthStore((state) => state.token)
  const { t } = useTranslation()

  return useMutation({
    mutationFn: (message) => createMessage(token, message),
    onMutate: async (message) => {
      await queryClient.cancelQueries({ queryKey: ['messages'] })

      const optimisticId = `optimistic-${Date.now()}-${Math.random().toString(36).slice(2)}`
      const optimisticMessage = {
        ...message,
        id: optimisticId,
        optimistic: true,
      }

      queryClient.setQueryData(['messages'], (oldMessages = []) => [
        ...oldMessages,
        optimisticMessage,
      ])

      return { optimisticId }
    },
    onSuccess: (createdMessage, _message, context) => {
      queryClient.setQueryData(['messages'], (oldMessages = []) => {
        const withoutOptimistic = oldMessages.filter(
          (item) => item.id !== context?.optimisticId,
        )
        // Сообщение могло уже прийти по сокету — не дублируем его
        if (withoutOptimistic.some((item) => item.id === createdMessage.id)) {
          return withoutOptimistic
        }
        return [...withoutOptimistic, createdMessage]
      })
    },
    onError: (_error, _message, context) => {
      queryClient.setQueryData(['messages'], (oldMessages = []) =>
        oldMessages.filter((item) => item.id !== context?.optimisticId),
      )
      notifications.show({
        color: 'red',
        title: t('notifications.sendErrorTitle'),
        message: t('notifications.sendErrorMessage'),
      })
    },
  })
}

export default useSendMessage
