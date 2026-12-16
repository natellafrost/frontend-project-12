import debug from 'debug'
import { notifications } from '@mantine/notifications'
import { QueryClient } from '@tanstack/react-query'
import { I18nextProvider } from 'react-i18next'

import App from './components/App.jsx'
import StoreProvider from './components/StoreProvider.jsx'
import i18n from './i18n.js'
import { createAuthStore } from './store/auth.js'
import { createUiStore } from './store/ui.js'

const logSocket = debug('chat:socket')

const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  })

// Сокет приходит параметром: приложение не создаёт соединение само,
// поэтому его можно подменить снаружи (например, в тестах).
const init = async (socket) => {
  socket?.on('connect', () => logSocket('connected: %s', socket.id))
  socket?.on('connect_error', (error) =>
    logSocket('connection error: %o', error),
  )

  // Всё состояние создаётся заново на каждый запуск приложения,
  // чтобы разные запуски (и тесты) не влияли друг на друга.
  i18n.changeLanguage('ru')
  notifications.clean()
  const authStore = createAuthStore()
  const uiStore = createUiStore()
  const queryClient = createQueryClient()

  return (
    <I18nextProvider i18n={i18n}>
      <StoreProvider authStore={authStore} uiStore={uiStore}>
        <App socket={socket} queryClient={queryClient} />
      </StoreProvider>
    </I18nextProvider>
  )
}

export default init
