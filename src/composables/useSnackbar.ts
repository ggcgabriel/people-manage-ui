import { reactive, provide, inject, type InjectionKey } from 'vue'

interface SnackbarState {
  show: boolean
  message: string
  color: string
}

interface SnackbarContext {
  snackbar: SnackbarState
  showSuccess: (message: string) => void
  showError: (message: string) => void
}

const SNACKBAR_KEY: InjectionKey<SnackbarContext> = Symbol('snackbar')

export function provideSnackbar() {
  const snackbar = reactive<SnackbarState>({
    show: false,
    message: '',
    color: '',
  })

  function showSuccess(message: string) {
    snackbar.show = true
    snackbar.message = message
    snackbar.color = 'success'
  }

  function showError(message: string) {
    snackbar.show = true
    snackbar.message = message
    snackbar.color = 'error'
  }

  const context: SnackbarContext = { snackbar, showSuccess, showError }
  provide(SNACKBAR_KEY, context)
  return context
}

export function useSnackbar(): SnackbarContext {
  const context = inject(SNACKBAR_KEY)
  if (!context) {
    throw new Error('useSnackbar() requires provideSnackbar() in a parent component')
  }
  return context
}
