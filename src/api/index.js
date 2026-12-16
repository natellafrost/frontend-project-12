const REQUEST_TIMEOUT_MS = 10000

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
    // Запрос не должен «висеть» вечно, если сеть пропала
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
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

export const signup = async (credentials) => {
  try {
    return await request('/signup', { method: 'POST', body: credentials })
  } catch (error) {
    if (error.status === 409) {
      const conflictError = new Error(
        'Пользователь с таким именем уже существует',
      )
      conflictError.status = 409
      throw conflictError
    }
    throw new Error('Не удалось зарегистрироваться. Попробуйте ещё раз.')
  }
}

export const getChannels = (token) => request('/channels', { token })

export const getMessages = (token) => request('/messages', { token })

export const createMessage = (token, message) =>
  request('/messages', { token, method: 'POST', body: message })

export const createChannel = (token, channel) =>
  request('/channels', { token, method: 'POST', body: channel })

export const updateChannel = (token, channelId, channel) =>
  request(`/channels/${encodeURIComponent(channelId)}`, {
    token,
    method: 'PATCH',
    body: channel,
  })

export const deleteChannel = (token, channelId) =>
  request(`/channels/${encodeURIComponent(channelId)}`, {
    token,
    method: 'DELETE',
  })
