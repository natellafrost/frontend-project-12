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
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { signup } from '../api/index.js'
import PageLayout from '../components/PageLayout.jsx'
import useAuthStore from '../store/auth.js'

const SignupPage = () => {
  const { t } = useTranslation()
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
    validate: {
      username: (value) =>
        isNotEmpty(t('validation.usernameRequired'))(value) ??
        hasLength({ min: 3, max: 20 }, t('validation.usernameLength'))(value),
      password: (value) =>
        isNotEmpty(t('validation.passwordRequired'))(value) ??
        hasLength({ min: 6 }, t('validation.passwordLength'))(value),
      confirmPassword: (value, values) =>
        isNotEmpty(t('validation.confirmPasswordRequired'))(value) ??
        matchesField('password', t('validation.passwordsMismatch'))(
          value,
          values,
        ),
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
        <Title ta="center">{t('signup.title')}</Title>
        <Paper withBorder shadow="md" p={30} mt={30} radius="md">
          <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
            <Stack>
              <TextInput
                label={t('signup.usernameLabel')}
                placeholder={t('signup.usernamePlaceholder')}
                required
                disabled={loading}
                {...form.getInputProps('username')}
              />
              <PasswordInput
                label={t('signup.passwordLabel')}
                placeholder={t('signup.passwordPlaceholder')}
                required
                disabled={loading}
                {...form.getInputProps('password')}
              />
              <PasswordInput
                label={t('signup.confirmLabel')}
                placeholder={t('signup.confirmPlaceholder')}
                required
                disabled={loading}
                {...form.getInputProps('confirmPassword')}
              />
              {error && (
                <Alert color="red" title={t('signup.errorTitle')}>
                  {error}
                </Alert>
              )}
              <Button type="submit" loading={loading} fullWidth>
                {t('signup.submit')}
              </Button>
            </Stack>
          </form>
          <Text ta="center" mt="md" size="sm">
            {t('signup.hasAccount')}{' '}
            <Anchor component={Link} to="/login">
              {t('signup.loginLink')}
            </Anchor>
          </Text>
        </Paper>
      </Container>
    </PageLayout>
  )
}

export default SignupPage
