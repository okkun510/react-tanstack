export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string

export const apiClient = {
  get: async <TResponse>(path: string): Promise<TResponse> => {
    const res = await fetch(`${API_BASE_URL}${path}`)
    return res.json()
  },

  post: async <TResponse, TBody>(path: string, body: TBody): Promise<TResponse> => {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    return res.json()
  },

  put: async <TResponse, TBody>(path: string, body: TBody): Promise<TResponse> => {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    return res.json()
  },

  delete: async <TResponse>(path: string): Promise<TResponse> => {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      method: 'DELETE',
    })
    return res.json()
  },
}
