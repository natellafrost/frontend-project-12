import './sentry.js'

import { createRoot } from 'react-dom/client'
import { io } from 'socket.io-client'

import init from './init.jsx'

const app = async () => {
  const root = createRoot(document.querySelector('#chat'))
  const socket = io()
  root.render(await init(socket))
}

app()
