import { Anchor, Container, Stack, Text, Title } from '@mantine/core'
import { Link } from 'react-router-dom'

const HomePage = () => (
  <Container size="sm" py="xl">
    <Stack>
      <Title>Hexlet Chat</Title>
      <Text c="dimmed">Добро пожаловать в чат!</Text>
      <Anchor component={Link} to="/login">
        Войти в чат
      </Anchor>
    </Stack>
  </Container>
)

export default HomePage
