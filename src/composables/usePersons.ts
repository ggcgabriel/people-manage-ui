import { computed, reactive } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import type { Person, PersonFormData, PersonFilters } from '../types/person'
import { personService } from '../services/personService'

export function getChangedFields(original: Person, updated: PersonFormData): Partial<PersonFormData> | null {
  const diff: Partial<PersonFormData> = {}
  if (updated.fullName !== original.fullName) diff.fullName = updated.fullName
  if (updated.email !== original.email) diff.email = updated.email
  if (updated.cpf !== original.cpf) diff.cpf = updated.cpf
  if (updated.birthDate !== original.birthDate.substring(0, 10)) diff.birthDate = updated.birthDate
  if (updated.phone !== original.phone) diff.phone = updated.phone
  return Object.keys(diff).length > 0 ? diff : null
}

export function usePersons() {
  const queryClient = useQueryClient()
  const filters = reactive<PersonFilters>({ page: 1, limit: 10 })

  const queryKey = computed(() => ['persons', { ...filters }])

  const { data, isLoading: loading, error, refetch } = useQuery({
    queryKey,
    queryFn: () => personService.getAll({ ...filters }),
  })

  const persons = computed(() => data.value?.data ?? [])
  const meta = computed(() => data.value?.meta ?? null)

  const createMutation = useMutation({
    mutationFn: (data: PersonFormData) => personService.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['persons'] }),
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data, original }: { id: string; data: PersonFormData; original: Person }) => {
      const changed = getChangedFields(original, data)
      if (!changed) return Promise.resolve(original)
      return personService.update(id, changed)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['persons'] }),
  })

  const toggleStatusMutation = useMutation({
    mutationFn: (id: string) => personService.toggleStatus(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['persons'] }),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => personService.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['persons'] }),
  })

  return {
    persons,
    meta,
    loading,
    error,
    filters,
    refetch,
    createMutation,
    updateMutation,
    toggleStatusMutation,
    deleteMutation,
  }
}
