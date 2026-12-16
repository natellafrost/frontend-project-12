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
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { login } from '../api/index.js'
import PageLayout from '../components/PageLayout.jsx'
import useAuthStore from '../store/auth.js'

const LoginPage = () => {
  const { t } = useTranslation()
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
        <Title ta="center">{t('login.title')}</Title>
        <Paper withBorder shadow="md" p={30} mt={30} radius="md">
          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack>
              <TextInput
                label={t('login.usernameLabel')}
                placeholder={t('login.usernamePlaceholder')}
                required
                {...form.getInputProps('username')}
              />
              <PasswordInput
                label={t('login.passwordLabel')}
                placeholder={t('login.passwordPlaceholder')}
                required
                {...form.getInputProps('password')}
              />
              {error && (
                <Alert color="red" title={t('login.errorTitle')}>
                  {error}
                </Alert>
              )}
              <Button type="submit" loading={loading} fullWidth>
                {t('login.submit')}
              </Button>
            </Stack>
          </form>
          <Text ta="center" mt="md" size="sm">
            {t('login.noAccount')}{' '}
            <Anchor component={Link} to="/signup">
              {t('login.signupLink')}
            </Anchor>
          </Text>
        </Paper>
      </Container>
    </PageLayout>
  )
}

export default LoginPage
