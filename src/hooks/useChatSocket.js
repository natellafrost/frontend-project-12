import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { useUiStoreApi } from '../store/ui.js'
import { removeChannel, upsertChannel } from '../utils/channels.js'

const useChatSocket = (socket) => {
  const queryClient = useQueryClient()
  const uiStore = useUiStoreApi()

  useEffect(() => {
    if (!socket) {
      return undefined
    }

    const handleNewMessage = (message) => {
      queryClient.setQueryData(['messages'], (oldMessages = []) => {
        if (oldMessages.some((item) => item.id === message.id)) {
          return oldMessages
        }
        return [...oldMessages, message]
      })
    }

    const handleRenameMessage = (message) => {
      queryClient.setQueryData(['messages'], (oldMessages = []) =>
        oldMessages.map((item) =>
          item.id === message.id ? { ...item, ...message } : item,
        ),
      )
    }

    const handleRemoveMessage = ({ id }) => {
      queryClient.setQueryData(['messages'], (oldMessages = []) =>
        oldMessages.filter((item) => item.id !== id),
      )
    }

    const handleNewChannel = (channel) => {
      upsertChannel(queryClient, channel)
    }

    const handleRenameChannel = (channel) => {
      upsertChannel(queryClient, channel)
    }

    const handleRemoveChannel = ({ id }) => {
      removeChannel(queryClient, id, uiStore)
    }

    socket.on('newMessage', handleNewMessage)
    socket.on('renameMessage', handleRenameMessage)
    socket.on('removeMessage', handleRemoveMessage)
    socket.on('newChannel', handleNewChannel)
    socket.on('renameChannel', handleRenameChannel)
    socket.on('removeChannel', handleRemoveChannel)

    return () => {
      socket.off('newMessage', handleNewMessage)
      socket.off('renameMessage', handleRenameMessage)
      socket.off('removeMessage', handleRemoveMessage)
      socket.off('newChannel', handleNewChannel)
      socket.off('renameChannel', handleRenameChannel)
      socket.off('removeChannel', handleRemoveChannel)
    }
  }, [socket, queryClient, uiStore])
}

export default useChatSocket
