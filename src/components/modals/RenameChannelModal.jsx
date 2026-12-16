import { useEffect } from 'react'
import { Alert, Button, Group, Modal, Stack, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'

import useChannels from '../../hooks/useChannels.js'
import { useRenameChannel } from '../../hooks/useChannelMutations.js'
import useUiStore from '../../store/ui.js'
import validateChannelName from '../../utils/channelName.js'

const EMPTY_LIST = []

const RenameChannelModal = ({ channelId }) => {
  const closeModal = useUiStore((state) => state.closeModal)
  const channels = useChannels().data ?? EMPTY_LIST
  const channel = channels.find((item) => item.id === channelId)
  const renameChannel = useRenameChannel()

  const form = useForm({
    initialValues: { name: channel?.name ?? '' },
    validate: {
      name: (value) => validateChannelName(value, channels, channelId),
    },
  })

  useEffect(() => {
    if (!channel) {
      closeModal()
    }
  }, [channel, closeModal])

  if (!channel) {
    return null
  }

  const handleClose = () => {
    if (!renameChannel.isPending) {
      closeModal()
    }
  }

  const handleSubmit = ({ name }) => {
    renameChannel.mutate(
      { channelId, name: name.trim() },
      { onSuccess: () => closeModal() },
    )
  }

  return (
    <Modal
      opened
      onClose={handleClose}
      title="Переименовать канал"
      centered
      closeOnClickOutside={!renameChannel.isPending}
      closeOnEscape={!renameChannel.isPending}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
            label="Имя канала"
            placeholder="Введите имя канала"
            data-autofocus
            required
            disabled={renameChannel.isPending}
            {...form.getInputProps('name')}
          />
          {renameChannel.isError && (
            <Alert color="red" title="Ошибка">
              Не удалось переименовать канал. Попробуйте ещё раз.
            </Alert>
          )}
          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={handleClose}
              disabled={renameChannel.isPending}
            >
              Отмена
            </Button>
            <Button type="submit" loading={renameChannel.isPending}>
              Сохранить
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}

export default RenameChannelModal
