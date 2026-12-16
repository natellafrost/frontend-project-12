import debug from 'debug'

import App from './components/App.jsx'

const logSocket = debug('chat:socket')

// Сокет приходит параметром: приложение не создаёт соединение само,
// поэтому его можно подменить снаружи (например, в тестах).
const init = async (socket) => {
  socket.on('connect', () => logSocket('connected: %s', socket.id))
  socket.on('connect_error', (error) => logSocket('connection error: %o', error))

  return <App socket={socket} />
}

export default init
