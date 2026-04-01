import { reactive, ref, computed } from 'vue'
import type { Person, PersonFormData } from '../types/person'
import { isValidCpf, sanitizeCpf } from '../utils/cpf'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/

type VuetifyRule = (value: string) => true | string

export const rules: Record<string, VuetifyRule[]> = {
  fullName: [
    (v: string) => !!v?.trim() || 'Nome completo é obrigatório',
  ],
  email: [
    (v: string) => !!v?.trim() || 'E-mail é obrigatório',
    (v: string) => EMAIL_REGEX.test(v) || 'E-mail inválido',
  ],
  cpf: [
    (v: string) => !!v?.trim() || 'CPF é obrigatório',
    (v: string) => isValidCpf(sanitizeCpf(v)) || 'CPF inválido',
  ],
  birthDate: [
    (v: string) => !!v || 'Data de nascimento é obrigatória',
  ],
  phone: [
    (v: string) => !!v?.trim() || 'Telefone é obrigatório',
    (v: string) => PHONE_REGEX.test(v) || 'Telefone inválido. Ex: (11) 91234-5678',
  ],
}

export function usePersonForm() {
  const editingId = ref<string | null>(null)

  const formData = reactive<PersonFormData>({
    fullName: '',
    email: '',
    cpf: '',
    birthDate: '',
    phone: '',
  })

  const isEditing = computed(() => !!editingId.value)

  function reset() {
    editingId.value = null
    formData.fullName = ''
    formData.email = ''
    formData.cpf = ''
    formData.birthDate = ''
    formData.phone = ''
  }

  function loadPerson(person: Person) {
    editingId.value = person.id
    formData.fullName = person.fullName
    formData.email = person.email
    formData.cpf = person.cpf
    formData.birthDate = person.birthDate.substring(0, 10)
    formData.phone = person.phone
  }

  return { formData, rules, isEditing, editingId, validate: () => true, reset, loadPerson }
}
