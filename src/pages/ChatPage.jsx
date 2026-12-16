import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'
import {
  ActionIcon,
  Alert,
  AppShell,
  Badge,
  Box,
  Button,
  Center,
  Flex,
  Group,
  Loader,
  Menu,
  NavLink,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { useTranslation } from 'react-i18next'

import AppHeader from '../components/AppHeader.jsx'
import AddChannelModal from '../components/modals/AddChannelModal.jsx'
import DeleteChannelModal from '../components/modals/DeleteChannelModal.jsx'
import RenameChannelModal from '../components/modals/RenameChannelModal.jsx'
import useChannels from '../hooks/useChannels.js'
import useChatSocket from '../hooks/useChatSocket.js'
import useMessages from '../hooks/useMessages.js'
import useSendMessage from '../hooks/useSendMessage.js'
import useAuthStore from '../store/auth.js'
import useUiStore from '../store/ui.js'
import cleanProfanity from '../utils/profanity.js'

const EMPTY_LIST = []

const ChatPage = ({ socket }) => {
  const { t } = useTranslation()
  const channelsQuery = useChannels()
  const messagesQuery = useMessages()
  const channels = channelsQuery.data ?? EMPTY_LIST
  const messages = messagesQuery.data ?? EMPTY_LIST

  const username = useAuthStore((state) => state.username)
  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)
  const modal = useUiStore((state) => state.modal)
  const openModal = useUiStore((state) => state.openModal)

  const sendMessage = useSendMessage()
  useChatSocket(socket)

  const messageForm = useForm({
    initialValues: { body: '' },
    validate: {
      body: (value) =>
        value.trim().length > 0 ? null : t('validation.messageRequired'),
    },
  })

  const viewportRef = useRef(null)

  const subscribeToConnection = useCallback(
    (callback) => {
      if (!socket) {
        return () => {}
      }
      socket.on('connect', callback)
      socket.on('disconnect', callback)
      return () => {
        socket.off('connect', callback)
        socket.off('disconnect', callback)
      }
    },
    [socket],
  )
  const isConnected = useSyncExternalStore(subscribeToConnection, () =>
    Boolean(socket?.connected),
  )

  // Уведомляем об ошибках загрузки данных
  useEffect(() => {
    if (channelsQuery.isError) {
      notifications.hide('channels-load-error')
      notifications.show({
        id: 'channels-load-error',
        color: 'red',
        title: t('notifications.channelsLoadErrorTitle'),
        message: t('notifications.channelsLoadErrorMessage'),
      })
    }
  }, [channelsQuery.isError, channelsQuery.errorUpdatedAt, t])

  useEffect(() => {
    if (messagesQuery.isError) {
      notifications.hide('messages-load-error')
      notifications.show({
        id: 'messages-load-error',
        color: 'red',
        title: t('notifications.messagesLoadErrorTitle'),
        message: t('notifications.messagesLoadErrorMessage'),
      })
    }
  }, [messagesQuery.isError, messagesQuery.errorUpdatedAt, t])

  // Уведомляем о потере и восстановлении соединения
  const previousConnectedRef = useRef(isConnected)
  const hasConnectedRef = useRef(isConnected)

  useEffect(() => {
    const wasConnected = previousConnectedRef.current
    previousConnectedRef.current = isConnected

    if (isConnected) {
      if (hasConnectedRef.current && !wasConnected) {
        notifications.hide('connection-lost')
        notifications.show({
          id: 'connection-restored',
          color: 'green',
          title: t('notifications.connectionRestoredTitle'),
          message: t('notifications.connectionRestoredMessage'),
        })
      }
      hasConnectedRef.current = true
    } else if (hasConnectedRef.current) {
      notifications.hide('connection-restored')
      notifications.show({
        id: 'connection-lost',
        color: 'red',
        title: t('notifications.connectionLostTitle'),
        message: t('notifications.connectionLostMessage'),
        autoClose: 5000,
      })
    }
  }, [isConnected, t])

  // Если текущий канал не выбран или исчез, открываем первый доступный
  useEffect(() => {
    if (
      channels.length > 0 &&
      !channels.some((channel) => channel.id === currentChannelId)
    ) {
      setCurrentChannelId(channels[0].id)
    }
  }, [channels, currentChannelId, setCurrentChannelId])

  const currentChannel = channels.find(
    (channel) => channel.id === currentChannelId,
  )
  const channelMessages = messages.filter(
    (message) => message.channelId === currentChannelId,
  )
  const messageCount = channelMessages.length

  // Прокручиваем ленту вниз при новых сообщениях и смене канала
  useEffect(() => {
    const viewport = viewportRef.current
    if (viewport) {
      viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' })
    }
  }, [messageCount, currentChannelId])

  const handleSubmit = ({ body }) => {
    const trimmedBody = body.trim()
    if (!trimmedBody || !currentChannelId) {
      return
    }

    messageForm.reset()
    sendMessage.mutate(
      {
        body: cleanProfanity(trimmedBody),
        channelId: currentChannelId,
        username,
      },
      {
        onError: () => {
          messageForm.setFieldValue('body', trimmedBody)
        },
      },
    )
  }

  return (
    <>
      <AppShell
        header={{ height: 56 }}
        navbar={{ width: 280, breakpoint: 'xs' }}
        padding={0}
      >
        <AppShell.Header>
          <AppHeader />
        </AppShell.Header>
        <AppShell.Navbar p="md">
          <Title order={4} mb="md">
            {t('header.brand')}
          </Title>
          <Group justify="space-between" mb="xs" wrap="nowrap">
            <Text fw={500}>{t('chat.channels')}</Text>
            <ActionIcon
              variant="light"
              size="sm"
              aria-label={t('chat.createChannel')}
              title={t('chat.createChannel')}
              onClick={() => openModal({ type: 'addChannel' })}
            >
              +
            </ActionIcon>
          </Group>
          {channelsQuery.isPending && (
            <Center py="md">
              <Loader size="sm" />
            </Center>
          )}
          {channelsQuery.isError && (
            <Alert color="red" title={t('chat.loadErrorTitle')}>
              {t('chat.loadChannelsError')}
              <Button
                variant="subtle"
                size="xs"
                mt="xs"
                onClick={() => channelsQuery.refetch()}
              >
                {t('chat.retry')}
              </Button>
            </Alert>
          )}
          <ScrollArea flex={1} type="auto">
            <Stack gap={2}>
              {channels.map((channel) => (
                <Group key={channel.id} gap={0} wrap="nowrap" align="center">
                  <NavLink
                    flex={1}
                    miw={0}
                    label={`# ${channel.name}`}
                    title={`# ${channel.name}`}
                    active={channel.id === currentChannelId}
                    onClick={() => setCurrentChannelId(channel.id)}
                    styles={{
                      label: {
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      },
                    }}
                  />
                  {channel.removable && (
                    <Menu position="bottom-end" withinPortal>
                      <Menu.Target>
                        <ActionIcon
                          variant="subtle"
                          color="gray"
                          size="sm"
                          aria-label={`${t('chat.manageChannel')} ${channel.name}`}
                          title={t('chat.manageChannel')}
                        >
                          ⋮
                        </ActionIcon>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item
                          onClick={() =>
                            openModal({
                              type: 'renameChannel',
                              channelId: channel.id,
                            })
                          }
                        >
                          {t('chat.renameChannel')}
                        </Menu.Item>
                        <Menu.Item
                          color="red"
                          onClick={() =>
                            openModal({
                              type: 'deleteChannel',
                              channelId: channel.id,
                            })
                          }
                        >
                          {t('chat.deleteChannel')}
                        </Menu.Item>
                      </Menu.Dropdown>
                    </Menu>
                  )}
                </Group>
              ))}
            </Stack>
          </ScrollArea>
        </AppShell.Navbar>

        <AppShell.Main>
          <Flex direction="column" h="calc(100vh - 56px)" miw={0}>
            <Paper withBorder p="md" radius={0}>
              <Flex justify="space-between" align="center" gap="sm">
                <Title
                  order={5}
                  style={{ overflowWrap: 'anywhere', minWidth: 0 }}
                >
                  {currentChannel
                    ? `# ${currentChannel.name}`
                    : t('chat.chatFallback')}
                </Title>
                <Badge
                  color={isConnected ? 'green' : 'yellow'}
                  variant="light"
                  style={{ flexShrink: 0 }}
                >
                  {isConnected
                    ? t('chat.connected')
                    : t('chat.reconnecting')}
                </Badge>
              </Flex>
            </Paper>

            <ScrollArea flex={1} p="md" viewportRef={viewportRef}>
              {messagesQuery.isPending && (
                <Center py="xl">
                  <Loader />
                </Center>
              )}
              {messagesQuery.isError && (
                <Alert color="red" title={t('chat.loadErrorTitle')}>
                  {t('chat.loadMessagesError')}
                  <Button
                    variant="subtle"
                    size="xs"
                    mt="xs"
                    onClick={() => messagesQuery.refetch()}
                  >
                    {t('chat.retry')}
                  </Button>
                </Alert>
              )}
              {!messagesQuery.isPending &&
                !messagesQuery.isError &&
                channelMessages.length === 0 && (
                  <Text c="dimmed">{t('chat.noMessages')}</Text>
                )}
              <Stack gap="sm">
                {channelMessages.map((message) => (
                  <Paper
                    key={message.id}
                    withBorder
                    p="sm"
                    radius="md"
                    opacity={message.optimistic ? 0.6 : 1}
                  >
                    <Group justify="space-between" gap="xs" mb={4}>
                      <Text fw={600} size="sm">
                        {message.username}
                      </Text>
                      {message.optimistic && (
                        <Text size="xs" c="dimmed">
                          {t('chat.sending')}
                        </Text>
                      )}
                    </Group>
                    <Text
                      style={{
                        overflowWrap: 'anywhere',
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {message.body}
                    </Text>
                  </Paper>
                ))}
              </Stack>
            </ScrollArea>

            <Paper withBorder p="md" radius={0}>
              <form onSubmit={messageForm.onSubmit(handleSubmit)}>
                <Flex gap="sm" align="flex-start">
                  <Box flex={1} miw={0}>
                    <TextInput
                      placeholder={t('chat.messagePlaceholder')}
                      aria-label={t('chat.messagePlaceholder')}
                      {...messageForm.getInputProps('body')}
                    />
                  </Box>
                  <Button type="submit" loading={sendMessage.isPending}>
                    {t('chat.send')}
                  </Button>
                </Flex>
              </form>
            </Paper>
          </Flex>
        </AppShell.Main>
      </AppShell>

      {modal?.type === 'addChannel' && <AddChannelModal />}
      {modal?.type === 'renameChannel' && (
        <RenameChannelModal channelId={modal.channelId} />
      )}
      {modal?.type === 'deleteChannel' && (
        <DeleteChannelModal channelId={modal.channelId} />
      )}
    </>
  )
}

export default ChatPage
