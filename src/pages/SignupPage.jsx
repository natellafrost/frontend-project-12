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
import {
  hasLength,
  isNotEmpty,
  matchesField,
  useForm,
} from '@mantine/form'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { signup } from '../api/index.js'
import PageLayout from '../components/PageLayout.jsx'
import useAuthStore from '../store/auth.js'

const notEmptyUsername = isNotEmpty('Введите имя пользователя')
const usernameLength = hasLength(
  { min: 3, max: 20 },
  'Имя пользователя должно быть от 3 до 20 символов',
)
const notEmptyPassword = isNotEmpty('Введите пароль')
const passwordLength = hasLength(
  { min: 6 },
  'Пароль должен быть не менее 6 символов',
)
const notEmptyConfirmPassword = isNotEmpty('Подтвердите пароль')
const passwordsMustMatch = matchesField(
  'password',
  'Пароли должны совпадать',
)

const SignupPage = () => {
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
    validate: {
      username: (value) => notEmptyUsername(value) ?? usernameLength(value),
      password: (value) => notEmptyPassword(value) ?? passwordLength(value),
      confirmPassword: (value, values) =>
        notEmptyConfirmPassword(value) ?? passwordsMustMatch(value, values),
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
      const data = await signup({
        username: values.username.trim(),
        password: values.password,
      })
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
        <Title ta="center">Регистрация в Hexlet Chat</Title>
        <Paper withBorder shadow="md" p={30} mt={30} radius="md">
          <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
            <Stack>
              <TextInput
                label="Имя пользователя"
                placeholder="Ваше имя"
                required
                disabled={loading}
                {...form.getInputProps('username')}
              />
              <PasswordInput
                label="Пароль"
                placeholder="Ваш пароль"
                required
                disabled={loading}
                {...form.getInputProps('password')}
              />
              <PasswordInput
                label="Подтверждение пароля"
                placeholder="Повторите пароль"
                required
                disabled={loading}
                {...form.getInputProps('confirmPassword')}
              />
              {error && (
                <Alert color="red" title="Ошибка регистрации">
                  {error}
                </Alert>
              )}
              <Button type="submit" loading={loading} fullWidth>
                Зарегистрироваться
              </Button>
            </Stack>
          </form>
          <Text ta="center" mt="md" size="sm">
            Уже есть аккаунт?{' '}
            <Anchor component={Link} to="/login">
              Войти
            </Anchor>
          </Text>
        </Paper>
      </Container>
    </PageLayout>
  )
}

export default SignupPage
