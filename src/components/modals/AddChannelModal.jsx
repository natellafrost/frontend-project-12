import { Alert, Button, Group, Modal, Stack, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useTranslation } from 'react-i18next'

import useChannels from '../../hooks/useChannels.js'
import { useCreateChannel } from '../../hooks/useChannelMutations.js'
import useUiStore from '../../store/ui.js'
import validateChannelName from '../../utils/channelName.js'
import cleanProfanity from '../../utils/profanity.js'

const EMPTY_LIST = []

const AddChannelModal = () => {
  const { t } = useTranslation()
  const closeModal = useUiStore((state) => state.closeModal)
  const channels = useChannels().data ?? EMPTY_LIST
  const createChannel = useCreateChannel()

  const form = useForm({
    initialValues: { name: '' },
    validate: {
      name: (value) => validateChannelName(value, channels),
    },
  })

  const handleClose = () => {
    if (!createChannel.isPending) {
      closeModal()
    }
  }

  const handleSubmit = ({ name }) => {
    createChannel.mutate(cleanProfanity(name.trim()), {
      onSuccess: () => closeModal(),
    })
  }

  return (
    <Modal
      opened
      onClose={handleClose}
      title={t('modals.createTitle')}
      centered
      closeOnClickOutside={!createChannel.isPending}
      closeOnEscape={!createChannel.isPending}
    >
      <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
        <Stack>
          <TextInput
            label={t('modals.channelNameLabel')}
            placeholder={t('modals.channelNamePlaceholder')}
            data-autofocus
            required
            disabled={createChannel.isPending}
            {...form.getInputProps('name')}
          />
          {createChannel.isError && (
            <Alert color="red" title={t('modals.errorTitle')}>
              {t('modals.createError')}
            </Alert>
          )}
          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={handleClose}
              disabled={createChannel.isPending}
            >
              {t('modals.cancel')}
            </Button>
            <Button type="submit" loading={createChannel.isPending}>
              {t('modals.create')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}

export default AddChannelModal
