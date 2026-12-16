import { useEffect } from 'react'
import { Alert, Button, Group, Modal, Stack, Text } from '@mantine/core'

import useChannels from '../../hooks/useChannels.js'
import { useDeleteChannel } from '../../hooks/useChannelMutations.js'
import useUiStore from '../../store/ui.js'

const EMPTY_LIST = []

const DeleteChannelModal = ({ channelId }) => {
  const closeModal = useUiStore((state) => state.closeModal)
  const channels = useChannels().data ?? EMPTY_LIST
  const channel = channels.find((item) => item.id === channelId)
  const deleteChannel = useDeleteChannel()

  useEffect(() => {
    if (!channel) {
      closeModal()
    }
  }, [channel, closeModal])

  if (!channel) {
    return null
  }

  const handleClose = () => {
    if (!deleteChannel.isPending) {
      closeModal()
    }
  }

  const handleDelete = () => {
    deleteChannel.mutate(channelId, {
      onSuccess: () => closeModal(),
    })
  }

  return (
    <Modal
      opened
      onClose={handleClose}
      title="Удалить канал?"
      centered
      closeOnClickOutside={!deleteChannel.isPending}
      closeOnEscape={!deleteChannel.isPending}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault()
          handleDelete()
        }}
      >
        <Stack>
          <Text>
            Вы уверены, что хотите удалить канал #{' '}
            <Text span fw={600} style={{ overflowWrap: 'anywhere' }}>
              {channel.name}
            </Text>
            ? Все сообщения в нём будут удалены.
          </Text>
          {deleteChannel.isError && (
            <Alert color="red" title="Ошибка">
              Не удалось удалить канал. Попробуйте ещё раз.
            </Alert>
          )}
          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={handleClose}
              disabled={deleteChannel.isPending}
            >
              Отмена
            </Button>
            <Button
              type="submit"
              color="red"
              loading={deleteChannel.isPending}
            >
              Удалить
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}

export default DeleteChannelModal
