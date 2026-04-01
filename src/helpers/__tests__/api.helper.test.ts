import { describe, it, expect, vi, beforeEach } from 'vitest'
import { api, ApiError } from '../api.helper'

const mockFetch = vi.fn()

beforeEach(() => {
  vi.stubGlobal('fetch', mockFetch)
  mockFetch.mockReset()
})

function jsonResponse(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  } as Response
}

function textResponse(text: string, status: number): Response {
  return {
    ok: false,
    status,
    json: () => Promise.reject(new Error('not JSON')),
    text: () => Promise.resolve(text),
  } as Response
}

describe('api helper', () => {
  describe('GET', () => {
    it('returns parsed JSON on success', async () => {
      mockFetch.mockResolvedValue(jsonResponse({ data: [] }))
      const result = await api.get('/people')
      expect(result).toEqual({ data: [] })
    })

    it('appends query params', async () => {
      mockFetch.mockResolvedValue(jsonResponse({ data: [] }))
      await api.get('/people', { page: 1, limit: 10, name: undefined })

      const calledUrl = mockFetch.mock.calls[0][0] as URL
      expect(calledUrl.searchParams.get('page')).toBe('1')
      expect(calledUrl.searchParams.get('limit')).toBe('10')
      expect(calledUrl.searchParams.has('name')).toBe(false)
    })
  })

  describe('error handling', () => {
    it('throws ApiError with message from JSON body', async () => {
      mockFetch.mockResolvedValue(
        jsonResponse({ message: 'CPF is invalid' }, 400),
      )

      await expect(api.get('/people')).rejects.toThrow(ApiError)
      await mockFetch.mockResolvedValue(
        jsonResponse({ message: 'CPF is invalid' }, 400),
      )
      try {
        await api.get('/people')
      } catch (e) {
        expect(e).toBeInstanceOf(ApiError)
        expect((e as ApiError).message).toBe('CPF is invalid')
        expect((e as ApiError).statusCode).toBe(400)
      }
    })

    it('joins array messages', async () => {
      mockFetch.mockResolvedValue(
        jsonResponse({ message: ['field1 error', 'field2 error'] }, 400),
      )

      try {
        await api.get('/test')
      } catch (e) {
        expect((e as ApiError).message).toBe('field1 error, field2 error')
      }
    })

    it('handles non-JSON error responses gracefully', async () => {
      mockFetch.mockResolvedValue(textResponse('<html>Server Error</html>', 500))

      try {
        await api.get('/test')
      } catch (e) {
        expect(e).toBeInstanceOf(ApiError)
        expect((e as ApiError).message).toBe('Erro 500')
      }
    })

    it('marks 409 as conflict', async () => {
      mockFetch.mockResolvedValue(
        jsonResponse({ message: 'CPF already in use' }, 409),
      )

      try {
        await api.post('/people', {})
      } catch (e) {
        expect((e as ApiError).isConflict).toBe(true)
      }
    })

    it('throws user-friendly error on network failure', async () => {
      mockFetch.mockRejectedValue(new TypeError('Failed to fetch'))

      try {
        await api.get('/test')
      } catch (e) {
        expect(e).toBeInstanceOf(ApiError)
        expect((e as ApiError).message).toContain('conectar ao servidor')
        expect((e as ApiError).statusCode).toBe(0)
      }
    })
  })

  describe('POST', () => {
    it('sends JSON body with correct headers', async () => {
      const body = { fullName: 'Test' }
      mockFetch.mockResolvedValue(jsonResponse({ id: '1', ...body }))

      await api.post('/people', body)

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/people'),
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }),
      )
    })
  })

  describe('DELETE', () => {
    it('resolves on successful delete', async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
      } as Response)

      await expect(api.delete('/people/1')).resolves.toBeUndefined()
    })
  })
})
