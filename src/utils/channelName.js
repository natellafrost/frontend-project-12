import { hasLength, isNotEmpty } from '@mantine/form'

import i18n from '../i18n.js'
import cleanProfanity from './profanity.js'

const validateChannelName = (value, channels, currentChannelId = null) => {
  const name = cleanProfanity(value.trim())

  const basicError =
    isNotEmpty(i18n.t('validation.channelNameRequired'))(name) ??
    hasLength(
      { min: 3, max: 20 },
      i18n.t('validation.channelNameLength'),
    )(name)
  if (basicError) {
    return basicError
  }

  const isDuplicate = channels.some(
    (channel) =>
      channel.id !== currentChannelId && channel.name.trim() === name,
  )
  if (isDuplicate) {
    return i18n.t('validation.channelNameDuplicate')
  }

  return null
}

export default validateChannelName
