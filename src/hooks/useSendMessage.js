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
    onSuccess: (createdMessage) => {
      queryClient.setQueryData(['messages'], (oldMessages = []) => {
        if (oldMessages.some((item) => item.id === createdMessage.id)) {
          return oldMessages
        }
        return [...oldMessages, createdMessage]
      })
    },
    onError: (_error, _message) => {
      notifications.show({
        color: 'red',
        title: t('notifications.sendErrorTitle'),
        message: t('notifications.sendErrorMessage'),
      })
    },
  })
}

export default useSendMessage
