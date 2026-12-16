const request = async (path, { token, method = 'GET', body } = {}) => {
  const headers = {}

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  const response = await fetch(`/api/v1${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`)
    error.status = response.status
    throw error
  }

  return response.json()
}

export const login = async (credentials) => {
  try {
    return await request('/login', { method: 'POST', body: credentials })
  } catch (error) {
    if (error.status === 401) {
      throw new Error('Неверное имя пользователя или пароль')
    }
    throw new Error('Не удалось войти. Попробуйте ещё раз.')
  }
}

export const getChannels = (token) => request('/channels', { token })

export const getMessages = (token) => request('/messages', { token })
