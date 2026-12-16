import { Stack, Text, Title } from '@mantine/core'

import PageLayout from '../components/PageLayout.jsx'

const NotFoundPage = () => (
  <PageLayout>
    <Stack p="xl">
      <Title order={1}>404</Title>
      <Text c="dimmed">Страница не найдена</Text>
    </Stack>
  </PageLayout>
)

export default NotFoundPage
