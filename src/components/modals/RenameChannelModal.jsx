import { useEffect } from 'react'
import { Alert, Button, Group, Modal, Stack, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useTranslation } from 'react-i18next'

import useChannels from '../../hooks/useChannels.js'
import { useRenameChannel } from '../../hooks/useChannelMutations.js'
import useUiStore from '../../store/ui.js'
import validateChannelName from '../../utils/channelName.js'
import cleanProfanity from '../../utils/profanity.js'

const EMPTY_LIST = []

const RenameChannelModal = ({ channelId }) => {
  const { t } = useTranslation()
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
      { channelId, name: cleanProfanity(name.trim()) },
      { onSuccess: () => closeModal() },
    )
  }

  return (
    <Modal
      opened
      onClose={handleClose}
      title={t('modals.renameTitle')}
      centered
      closeOnClickOutside={!renameChannel.isPending}
      closeOnEscape={!renameChannel.isPending}
    >
      <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
        <Stack>
          <TextInput
            label={t('modals.channelNameLabel')}
            placeholder={t('modals.channelNamePlaceholder')}
            data-autofocus
            required
            disabled={renameChannel.isPending}
            {...form.getInputProps('name')}
          />
          {renameChannel.isError && (
            <Alert color="red" title={t('modals.errorTitle')}>
              {t('modals.renameError')}
            </Alert>
          )}
          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={handleClose}
              disabled={renameChannel.isPending}
            >
              {t('modals.cancel')}
            </Button>
            <Button type="submit" loading={renameChannel.isPending}>
              {t('modals.save')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}

export default RenameChannelModal
