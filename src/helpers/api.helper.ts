const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

interface ApiError {
  message: string | string[]
}

function parseErrorMessage(body: ApiError): string {
  return Array.isArray(body.message)
    ? body.message.join(', ')
    : body.message
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body: ApiError = await response.json()
    throw new Error(parseErrorMessage(body))
  }
  return response.json() as Promise<T>
}

async function handleVoidResponse(response: Response): Promise<void> {
  if (!response.ok) {
    const body: ApiError = await response.json()
    throw new Error(parseErrorMessage(body))
  }
}

export const api = {
  async get<T>(path: string): Promise<T> {
    const response = await fetch(`${BASE_URL}${path}`)
    return handleResponse<T>(response)
  },

  async post<T>(path: string, body: unknown): Promise<T> {
    const response = await fetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    return handleResponse<T>(response)
  },

  async patch<T>(path: string, body: unknown): Promise<T> {
    const response = await fetch(`${BASE_URL}${path}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    return handleResponse<T>(response)
  },

  async delete(path: string): Promise<void> {
    const response = await fetch(`${BASE_URL}${path}`, {
      method: 'DELETE',
    })
    return handleVoidResponse(response)
  },
}
