import { useEffect } from 'react'
import { Alert, Button, Group, Modal, Stack, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'

import useChannels from '../../hooks/useChannels.js'
import { useDeleteChannel } from '../../hooks/useChannelMutations.js'
import useUiStore from '../../store/ui.js'

const EMPTY_LIST = []

const DeleteChannelModal = ({ channelId }) => {
  const { t } = useTranslation()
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
      title={t('modals.deleteTitle')}
      centered
      closeOnClickOutside={!deleteChannel.isPending}
      closeOnEscape={!deleteChannel.isPending}
    >
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          handleDelete()
        }}
      >
        <Stack>
          <Text style={{ overflowWrap: 'anywhere' }}>
            {t('modals.deleteConfirmation', { name: channel.name })}
          </Text>
          {deleteChannel.isError && (
            <Alert color="red" title={t('modals.errorTitle')}>
              {t('modals.deleteError')}
            </Alert>
          )}
          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={handleClose}
              disabled={deleteChannel.isPending}
            >
              {t('modals.cancel')}
            </Button>
            <Button
              type="submit"
              color="red"
              loading={deleteChannel.isPending}
            >
              {t('modals.delete')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}

export default DeleteChannelModal
