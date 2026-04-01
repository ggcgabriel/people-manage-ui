const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export class ApiError extends Error {
  readonly statusCode: number

  constructor(message: string, statusCode: number) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
  }

  get isConflict(): boolean {
    return this.statusCode === 409
  }
}

interface ApiErrorBody {
  message: string | string[]
}

function parseErrorMessage(body: ApiErrorBody): string {
  return Array.isArray(body.message)
    ? body.message.join(', ')
    : body.message
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let message = `Erro ${response.status}`
    try {
      const body: ApiErrorBody = await response.json()
      message = parseErrorMessage(body)
    } catch {
      // non-JSON error body — use default message
    }
    throw new ApiError(message, response.status)
  }
  return response.json() as Promise<T>
}

async function handleVoidResponse(response: Response): Promise<void> {
  if (!response.ok) {
    let message = `Erro ${response.status}`
    try {
      const body: ApiErrorBody = await response.json()
      message = parseErrorMessage(body)
    } catch {
      // non-JSON error body
    }
    throw new ApiError(message, response.status)
  }
}

async function safeFetch(input: string | URL, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(input, init)
  } catch {
    throw new ApiError(
      'Não foi possível conectar ao servidor. Verifique sua conexão.',
      0,
    )
  }
}

type QueryParams = Record<string, string | number | boolean | undefined>

export const api = {
  async get<T>(path: string, params?: QueryParams): Promise<T> {
    const url = new URL(`${BASE_URL}${path}`)
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) url.searchParams.set(key, String(value))
      }
    }
    const response = await safeFetch(url)
    return handleResponse<T>(response)
  },

  async post<T>(path: string, body: unknown): Promise<T> {
    const response = await safeFetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    return handleResponse<T>(response)
  },

  async patch<T>(path: string, body: unknown): Promise<T> {
    const response = await safeFetch(`${BASE_URL}${path}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    return handleResponse<T>(response)
  },

  async delete(path: string): Promise<void> {
    const response = await safeFetch(`${BASE_URL}${path}`, {
      method: 'DELETE',
    })
    return handleVoidResponse(response)
  },
}
