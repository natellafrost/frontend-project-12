import useUiStore from '../store/ui.js'

export const upsertChannel = (queryClient, channel) => {
  queryClient.setQueryData(['channels'], (channels = []) => {
    if (channels.some((item) => item.id === channel.id)) {
      return channels.map((item) =>
        item.id === channel.id ? { ...item, ...channel } : item,
      )
    }
    return [...channels, channel]
  })
}

export const removeChannel = (queryClient, channelId) => {
  const channels = queryClient.getQueryData(['channels']) ?? []
  const remainingChannels = channels.filter(
    (channel) => channel.id !== channelId,
  )

  queryClient.setQueryData(['channels'], remainingChannels)
  queryClient.setQueryData(['messages'], (messages = []) =>
    messages.filter((message) => message.channelId !== channelId),
  )

  const ui = useUiStore.getState()
  if (ui.currentChannelId === channelId) {
    // Пользователей из удалённого канала перемещаем в канал по умолчанию
    const defaultChannel =
      remainingChannels.find((channel) => channel.removable === false) ??
      remainingChannels[0]
    ui.setCurrentChannelId(defaultChannel?.id ?? null)
  }
}
