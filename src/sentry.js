import * as Sentry from '@sentry/react'

// DSN клиентский и не является секретом; его можно переопределить через env
const DEFAULT_DSN =
  'https://005c28b813cc48edb93e36ec832a1c19@namaste.bugsink.com/1'

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN || DEFAULT_DSN,
  environment: import.meta.env.MODE,
  // Отслеживаем только ошибки, без performance-трейсинга
  tracesSampleRate: 0,
  sendDefaultPii: false,
})

export default Sentry
