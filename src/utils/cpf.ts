export function sanitizeCpf(cpf: string): string {
  return cpf.replace(/\D/g, '')
}

export function isValidCpf(cpf: string): boolean {
  const digits = sanitizeCpf(cpf)

  if (digits.length !== 11) {
    return false
  }

  if (/^(\d)\1{10}$/.test(digits)) {
    return false
  }

  let sum = 0
  for (let i = 0; i < 9; i++) {
    sum += parseInt(digits[i], 10) * (10 - i)
  }
  let remainder = (sum * 10) % 11
  if (remainder === 10) {
    remainder = 0
  }
  if (remainder !== parseInt(digits[9], 10)) {
    return false
  }

  sum = 0
  for (let i = 0; i < 10; i++) {
    sum += parseInt(digits[i], 10) * (11 - i)
  }
  remainder = (sum * 10) % 11
  if (remainder === 10) {
    remainder = 0
  }
  if (remainder !== parseInt(digits[10], 10)) {
    return false
  }

  return true
}

export function formatCpf(cpf: string): string {
  const digits = sanitizeCpf(cpf)
  return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
}
