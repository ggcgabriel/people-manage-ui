export interface Person {
  id: string
  fullName: string
  email: string
  cpf: string
  birthDate: string
  phone: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface PersonFormData {
  fullName: string
  email: string
  cpf: string
  birthDate: string
  phone: string
}

export interface PaginationMeta {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: PaginationMeta
}

export interface PersonFilters {
  page?: number
  limit?: number
  name?: string
  email?: string
  cpf?: string
  isActive?: boolean
}
