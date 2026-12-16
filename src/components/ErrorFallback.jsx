import { Button, Container, Paper, Stack, Text, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'

const ErrorFallback = () => {
  const { t } = useTranslation()

  return (
    <Container size={480} py={80}>
      <Paper withBorder shadow="md" p="xl" radius="md">
        <Stack align="center">
          <Title order={2} ta="center">
            {t('errorBoundary.title')}
          </Title>
          <Text c="dimmed" ta="center">
            {t('errorBoundary.message')}
          </Text>
          <Button onClick={() => window.location.reload()}>
            {t('errorBoundary.reload')}
          </Button>
        </Stack>
      </Paper>
    </Container>
  )
}

export default ErrorFallback
