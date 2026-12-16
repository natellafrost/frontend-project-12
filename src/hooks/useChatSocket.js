import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'

const useChatSocket = (socket) => {
  const queryClient = useQueryClient()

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

    socket.on('newMessage', handleNewMessage)
    socket.on('renameMessage', handleRenameMessage)
    socket.on('removeMessage', handleRemoveMessage)

    return () => {
      socket.off('newMessage', handleNewMessage)
      socket.off('renameMessage', handleRenameMessage)
      socket.off('removeMessage', handleRemoveMessage)
    }
  }, [socket, queryClient])
}

export default useChatSocket
