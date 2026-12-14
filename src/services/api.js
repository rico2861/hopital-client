const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

async function request(path, method = 'GET', body) {
  let response

  try {
    response = await fetch(BASE_URL + path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    })
  } catch (error) {
    console.error(`[API] ${method} ${path} request failed`, error)
    throw new Error('Une erreur est survenue. Veuillez réessayer.')
  }

  let data
  try {
    data = await response.json()
  } catch (error) {
    console.error(`[API] ${method} ${path} returned an invalid response`, error)
    throw new Error('Une erreur est survenue. Veuillez réessayer.')
  }

  if (!response.ok) {
    const linked = /foreign key/i.test(data.error)
    console.error(`[API] ${method} ${path} failed with status ${response.status}`, data.error)
    if (response.status >= 500) {
      throw new Error('Une erreur est survenue. Veuillez réessayer.')
    }
    throw new Error(
      linked
        ? 'Action impossible : cet enregistrement est lié à d’autres données.'
        : data.error || 'Une erreur est survenue. Veuillez réessayer.'
    )
  }

  return data
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, 'POST', body),
  put: (path, body) => request(path, 'PUT', body),
  remove: (path, body) => request(path, 'DELETE', body)
}
