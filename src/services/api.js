const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

async function request(path, method = 'GET', body) {
  let response

  try {
    response = await fetch(BASE_URL + path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    })
  } catch {
    throw new Error('Serveur injoignable. Vérifiez que l’API est démarrée.')
  }

  const data = await response.json()

  if (!response.ok) {
    const linked = /foreign key/i.test(data.error)
    throw new Error(linked ? 'Action impossible : cet enregistrement est lié à d’autres données.' : data.error)
  }

  return data
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, 'POST', body),
  put: (path, body) => request(path, 'PUT', body),
  remove: (path, body) => request(path, 'DELETE', body)
}
