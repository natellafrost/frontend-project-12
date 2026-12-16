import { Anchor, Container, Stack, Text, Title } from '@mantine/core'
import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <Container size="sm" py="xl">
    <Stack>
      <Title order={1}>404</Title>
      <Text c="dimmed">Страница не найдена</Text>
      <Anchor component={Link} to="/">
        Вернуться на главную
      </Anchor>
    </Stack>
  </Container>
)

export default NotFoundPage
