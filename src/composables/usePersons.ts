import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import type { PersonFormData } from '../types/person'
import { personService } from '../services/personService'

const PERSONS_KEY = ['persons'] as const

export function usePersons() {
  const queryClient = useQueryClient()

  const { data: persons, isLoading: loading, error } = useQuery({
    queryKey: PERSONS_KEY,
    queryFn: personService.getAll,
  })

  const createMutation = useMutation({
    mutationFn: (data: PersonFormData) => personService.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PERSONS_KEY }),
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: PersonFormData }) =>
      personService.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PERSONS_KEY }),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => personService.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PERSONS_KEY }),
  })

  return {
    persons,
    loading,
    error,
    createMutation,
    updateMutation,
    deleteMutation,
  }
}
