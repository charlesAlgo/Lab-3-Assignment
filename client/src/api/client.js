/**
 * client.js
 * The one place the front end talks to the Express API.
 *
 * URLs are relative ("/api/projects"): in development the Vite dev server
 * proxies /api and /auth to Express on port 3000 (see vite.config.js), and in
 * production Express serves this app itself, so no host name is ever needed.
 *
 * The signed-in user's JWT is held here (set by AuthContext) and sent as
 * "Authorization: Bearer <token>" on every request. Any non-2xx response is
 * turned into a thrown Error carrying the server's { error } message, so pages
 * can simply try/catch and show err.message.
 */

let authToken = null

/** Called by AuthContext whenever the user signs in or out. */
export function setAuthToken(token) {
  authToken = token || null
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export async function apiRequest(method, path, body) {
  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (authToken) headers.Authorization = `Bearer ${authToken}`

  let response
  try {
    response = await fetch(path, {
      method,
      headers,
      credentials: 'include',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Cannot reach the server. Is the backend running?', 0)
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    const message = data?.error || `Request failed (${response.status})`
    throw new ApiError(message, response.status)
  }
  return data
}

/**
 * Builds the six CRUD calls for one REST resource, mirroring the backend's
 * crud.factory.js: list, read, create, update, remove, removeAll.
 */
export function resource(basePath) {
  return {
    list: () => apiRequest('GET', basePath),
    read: (id) => apiRequest('GET', `${basePath}/${id}`),
    create: (values) => apiRequest('POST', basePath, values).then((res) => res.data),
    update: (id, values) => apiRequest('PUT', `${basePath}/${id}`, values).then((res) => res.data),
    remove: (id) => apiRequest('DELETE', `${basePath}/${id}`),
    removeAll: () => apiRequest('DELETE', basePath),
  }
}
