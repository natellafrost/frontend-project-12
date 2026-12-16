import { useEffect } from 'react'
import {
  Alert,
  AppShell,
  Box,
  Button,
  Center,
  Flex,
  Loader,
  NavLink,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'

import useChannels from '../hooks/useChannels.js'
import useMessages from '../hooks/useMessages.js'
import useUiStore from '../store/ui.js'

const EMPTY_LIST = []

const ChatPage = () => {
  const channelsQuery = useChannels()
  const messagesQuery = useMessages()
  const channels = channelsQuery.data ?? EMPTY_LIST
  const messages = messagesQuery.data ?? EMPTY_LIST

  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)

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

  return (
    <AppShell navbar={{ width: 280, breakpoint: 'xs' }} padding={0}>
      <AppShell.Navbar p="md">
        <Title order={4} mb="md">
          Hexlet Chat
        </Title>
        <Text fw={500} mb="xs">
          Каналы
        </Text>
        {channelsQuery.isPending && (
          <Center py="md">
            <Loader size="sm" />
          </Center>
        )}
        {channelsQuery.isError && (
          <Alert color="red" title="Ошибка загрузки">
            Не удалось загрузить каналы
            <Button
              variant="subtle"
              size="xs"
              mt="xs"
              onClick={() => channelsQuery.refetch()}
            >
              Повторить
            </Button>
          </Alert>
        )}
        <ScrollArea flex={1}>
          <Stack gap={2}>
            {channels.map((channel) => (
              <NavLink
                key={channel.id}
                label={channel.name}
                active={channel.id === currentChannelId}
                onClick={() => setCurrentChannelId(channel.id)}
              />
            ))}
          </Stack>
        </ScrollArea>
      </AppShell.Navbar>

      <AppShell.Main>
        <Flex direction="column" h="100vh">
          <Paper withBorder p="md" radius={0}>
            <Title order={5}>
              {currentChannel ? `# ${currentChannel.name}` : 'Чат'}
            </Title>
          </Paper>

          <ScrollArea flex={1} p="md">
            {messagesQuery.isPending && (
              <Center py="xl">
                <Loader />
              </Center>
            )}
            {messagesQuery.isError && (
              <Alert color="red" title="Ошибка загрузки">
                Не удалось загрузить сообщения
                <Button
                  variant="subtle"
                  size="xs"
                  mt="xs"
                  onClick={() => messagesQuery.refetch()}
                >
                  Повторить
                </Button>
              </Alert>
            )}
            {!messagesQuery.isPending &&
              !messagesQuery.isError &&
              channelMessages.length === 0 && (
                <Text c="dimmed">В этом канале пока нет сообщений</Text>
              )}
            <Stack gap="sm">
              {channelMessages.map((message) => (
                <Paper key={message.id} withBorder p="sm" radius="md">
                  <Text fw={600} size="sm">
                    {message.username}
                  </Text>
                  <Text>{message.body}</Text>
                </Paper>
              ))}
            </Stack>
          </ScrollArea>

          <Paper withBorder p="md" radius={0}>
            <form onSubmit={(event) => event.preventDefault()}>
              <Flex gap="sm">
                <Box flex={1}>
                  <TextInput
                    placeholder="Введите сообщение"
                    aria-label="Введите сообщение"
                  />
                </Box>
                <Button type="submit">Отправить</Button>
              </Flex>
            </form>
          </Paper>
        </Flex>
      </AppShell.Main>
    </AppShell>
  )
}

export default ChatPage
