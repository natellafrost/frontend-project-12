import { useState } from 'react'
import {
  Alert,
  Anchor,
  Button,
  Container,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { login } from '../api/index.js'
import PageLayout from '../components/PageLayout.jsx'
import useAuthStore from '../store/auth.js'

const LoginPage = () => {
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
  })
  const token = useAuthStore((state) => state.token)
  const setAuth = useAuthStore((state) => state.setAuth)
  const navigate = useNavigate()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  if (token) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (values) => {
    setError(null)
    setLoading(true)

    try {
      const data = await login(values)
      setAuth({ token: data.token, username: data.username })
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageLayout>
      <Container size={420} py={40}>
        <Title ta="center">Вход в Hexlet Chat</Title>
        <Paper withBorder shadow="md" p={30} mt={30} radius="md">
          <form onSubmit={form.onSubmit(handleSubmit)}>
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
              {error && (
                <Alert color="red" title="Ошибка авторизации">
                  {error}
                </Alert>
              )}
              <Button type="submit" loading={loading} fullWidth>
                Войти
              </Button>
            </Stack>
          </form>
          <Text ta="center" mt="md" size="sm">
            Нет аккаунта?{' '}
            <Anchor component={Link} to="/signup">
              Зарегистрироваться
            </Anchor>
          </Text>
        </Paper>
      </Container>
    </PageLayout>
  )
}

export default LoginPage
