import { hasLength, isNotEmpty } from '@mantine/form'

const notEmpty = isNotEmpty('Введите имя канала')
const validLength = hasLength(
  { min: 3, max: 20 },
  'Имя канала должно быть от 3 до 20 символов',
)

const validateChannelName = (value, channels, currentChannelId = null) => {
  const name = value.trim()

  const basicError = notEmpty(name) ?? validLength(name)
  if (basicError) {
    return basicError
  }

  const isDuplicate = channels.some(
    (channel) =>
      channel.id !== currentChannelId && channel.name.trim() === name,
  )
  if (isDuplicate) {
    return 'Канал с таким именем уже существует'
  }

  return null
}

export default validateChannelName
