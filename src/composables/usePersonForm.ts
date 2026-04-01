import { reactive, ref, computed } from 'vue'
import type { Person, PersonFormData } from '../types/person'
import { isValidCpf, sanitizeCpf } from '../utils/cpf'

interface FormErrors {
  fullName: string
  email: string
  cpf: string
  birthDate: string
  phone: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/

export function usePersonForm() {
  const editingId = ref<string | null>(null)

  const formData = reactive<PersonFormData>({
    fullName: '',
    email: '',
    cpf: '',
    birthDate: '',
    phone: '',
  })

  const errors = reactive<FormErrors>({
    fullName: '',
    email: '',
    cpf: '',
    birthDate: '',
    phone: '',
  })

  const isEditing = computed(() => !!editingId.value)

  function validate(): boolean {
    let valid = true

    errors.fullName = ''
    errors.email = ''
    errors.cpf = ''
    errors.birthDate = ''
    errors.phone = ''

    if (!formData.fullName.trim()) {
      errors.fullName = 'Nome completo é obrigatório'
      valid = false
    }

    if (!formData.email.trim()) {
      errors.email = 'E-mail é obrigatório'
      valid = false
    } else if (!EMAIL_REGEX.test(formData.email)) {
      errors.email = 'E-mail inválido'
      valid = false
    }

    if (!formData.cpf.trim()) {
      errors.cpf = 'CPF é obrigatório'
      valid = false
    } else if (!isValidCpf(sanitizeCpf(formData.cpf))) {
      errors.cpf = 'CPF inválido'
      valid = false
    }

    if (!formData.birthDate) {
      errors.birthDate = 'Data de nascimento é obrigatória'
      valid = false
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Telefone é obrigatório'
      valid = false
    } else if (!PHONE_REGEX.test(formData.phone)) {
      errors.phone = 'Telefone inválido. Ex: (11) 91234-5678'
      valid = false
    }

    return valid
  }

  function reset() {
    editingId.value = null
    formData.fullName = ''
    formData.email = ''
    formData.cpf = ''
    formData.birthDate = ''
    formData.phone = ''
    errors.fullName = ''
    errors.email = ''
    errors.cpf = ''
    errors.birthDate = ''
    errors.phone = ''
  }

  function loadPerson(person: Person) {
    editingId.value = person.id
    formData.fullName = person.fullName
    formData.email = person.email
    formData.cpf = person.cpf
    formData.birthDate = person.birthDate.substring(0, 10)
    formData.phone = person.phone
    errors.fullName = ''
    errors.email = ''
    errors.cpf = ''
    errors.birthDate = ''
    errors.phone = ''
  }

  return { formData, errors, isEditing, editingId, validate, reset, loadPerson }
}
