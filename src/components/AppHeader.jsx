import { Anchor, Button, Group } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'

import useAuthStore from '../store/auth.js'

const AppHeader = () => {
  const { t } = useTranslation()
  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <Group h="100%" px="md" justify="space-between" wrap="nowrap">
      <Anchor component={Link} to="/" fw={700} size="lg" c="inherit">
        {t('header.brand')}
      </Anchor>
      {token && (
        <Button variant="subtle" size="sm" onClick={handleLogout}>
          {t('header.logout')}
        </Button>
      )}
    </Group>
  )
}

export default AppHeader
