import { Stack, Text, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'

import PageLayout from '../components/PageLayout.jsx'

const NotFoundPage = () => {
  const { t } = useTranslation()

  return (
    <PageLayout>
      <Stack p="xl">
        <Title order={1}>{t('notFound.code')}</Title>
        <Text c="dimmed">{t('notFound.message')}</Text>
      </Stack>
    </PageLayout>
  )
}

export default NotFoundPage
