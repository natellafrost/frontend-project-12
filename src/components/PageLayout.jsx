import { AppShell } from '@mantine/core'

import AppHeader from './AppHeader.jsx'

const HEADER_HEIGHT = 56

const PageLayout = ({ children }) => (
  <AppShell header={{ height: HEADER_HEIGHT }} padding={0}>
    <AppShell.Header>
      <AppHeader />
    </AppShell.Header>
    <AppShell.Main>{children}</AppShell.Main>
  </AppShell>
)

export { HEADER_HEIGHT }
export default PageLayout
