import debug from 'debug'
import { I18nextProvider } from 'react-i18next'

import App from './components/App.jsx'
import i18n from './i18n.js'

const logSocket = debug('chat:socket')

// Сокет приходит параметром: приложение не создаёт соединение само,
// поэтому его можно подменить снаружи (например, в тестах).
const init = async (socket) => {
  socket.on('connect', () => logSocket('connected: %s', socket.id))
  socket.on('connect_error', (error) => logSocket('connection error: %o', error))

  return (
    <I18nextProvider i18n={i18n}>
      <App socket={socket} />
    </I18nextProvider>
  )
}

export default init
