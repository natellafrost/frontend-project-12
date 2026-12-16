import { Anchor, Button, Group } from '@mantine/core'
import { Link, useNavigate } from 'react-router-dom'

import useAuthStore from '../store/auth.js'

const AppHeader = () => {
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
        Hexlet Chat
      </Anchor>
      {token && (
        <Button variant="subtle" size="sm" onClick={handleLogout}>
          Выйти
        </Button>
      )}
    </Group>
  )
}

export default AppHeader
