import {
  Button,
  Container,
  Paper,
  PasswordInput,
  Stack,
  TextInput,
  Title,
} from '@mantine/core'
import { useForm } from '@mantine/form'

const LoginPage = () => {
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
  })

  return (
    <Container size={420} py={40}>
      <Title ta="center">Вход в Hexlet Chat</Title>
      <Paper withBorder shadow="md" p={30} mt={30} radius="md">
        <form onSubmit={form.onSubmit(() => undefined)}>
          <Stack>
            <TextInput
              label="Имя пользователя"
              placeholder="Ваше имя"
              required
              {...form.getInputProps('username')}
            />
            <PasswordInput
              label="Пароль"
              placeholder="Ваш пароль"
              required
              {...form.getInputProps('password')}
            />
            <Button type="submit" fullWidth>
              Войти
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  )
}

export default LoginPage
