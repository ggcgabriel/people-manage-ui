import type { Person, PersonFormData, PersonFilters, PaginatedResponse } from '../types/person'
import { api } from '../helpers/api.helper'

export const personService = {
  getAll: (filters?: PersonFilters) =>
    api.get<PaginatedResponse<Person>>('/people', filters as Record<string, string | number | boolean | undefined>),
  getById: (id: string) => api.get<Person>(`/people/${id}`),
  create: (data: PersonFormData) => api.post<Person>('/people', data),
  update: (id: string, data: Partial<PersonFormData>) => api.patch<Person>(`/people/${id}`, data),
  toggleStatus: (id: string) => api.patch<Person>(`/people/${id}/toggle-status`, {}),
  remove: (id: string) => api.delete(`/people/${id}`),
}
