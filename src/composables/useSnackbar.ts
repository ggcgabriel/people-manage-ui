import { reactive } from 'vue'

const snackbar = reactive({
  show: false,
  message: '',
  color: '',
})

export function useSnackbar() {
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

  return { snackbar, showSuccess, showError }
}
