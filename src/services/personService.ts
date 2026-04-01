import type { Person, PersonFormData } from '../types/person'
import { api } from '../helpers/api.helper'

export const personService = {
  getAll: () => api.get<Person[]>('/people'),
  getById: (id: string) => api.get<Person>(`/people/${id}`),
  create: (data: PersonFormData) => api.post<Person>('/people', data),
  update: (id: string, data: PersonFormData) => api.patch<Person>(`/people/${id}`, data),
  remove: (id: string) => api.delete(`/people/${id}`),
}
