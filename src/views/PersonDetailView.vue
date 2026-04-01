<script setup lang="ts">
import { ref } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { useRouter } from 'vue-router'
import { personService } from '../services/personService'
import { useSnackbar } from '../composables/useSnackbar'
import { formatCpf } from '../utils/cpf'
import { formatDate, formatDateTime, formatPhone } from '../utils/formatters'
import PersonFormDialog from '../components/PersonFormDialog.vue'
import type { PersonFormData } from '../types/person'

const props = defineProps<{ id: string }>()
const router = useRouter()
const queryClient = useQueryClient()
const { showSuccess, showError } = useSnackbar()

const dialogOpen = ref(false)

const { data: person, isLoading, error, refetch } = useQuery({
  queryKey: ['person', props.id],
  queryFn: () => personService.getById(props.id),
})

const toggleStatusMutation = useMutation({
  mutationFn: (id: string) => personService.toggleStatus(id),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['person', props.id] })
    queryClient.invalidateQueries({ queryKey: ['persons'] })
  },
})

const updateMutation = useMutation({
  mutationFn: (data: PersonFormData) => personService.update(props.id, data),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['person', props.id] })
    queryClient.invalidateQueries({ queryKey: ['persons'] })
  },
})

async function handleToggleStatus() {
  if (!person.value) return
  try {
    await toggleStatusMutation.mutateAsync(person.value.id)
    showSuccess(`Status de ${person.value.fullName} alterado com sucesso`)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao alterar status'
    showError(message)
  }
}

async function handleSave(data: PersonFormData) {
  try {
    await updateMutation.mutateAsync(data)
    showSuccess('Pessoa atualizada com sucesso')
    dialogOpen.value = false
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro inesperado'
    showError(message)
  }
}
</script>

<template>
  <v-card flat class="border-b">
    <div class="d-flex align-center justify-space-between px-6 pt-3">
      <div class="d-flex align-center ga-3">
        <v-btn icon="mdi-arrow-left" variant="text" size="small" aria-label="Voltar" @click="router.push('/')" />
        <v-avatar color="primary" variant="tonal" size="32">
          <v-icon size="16">mdi-account</v-icon>
        </v-avatar>
        <h1 class="text-h6 font-weight-bold">Detalhes da Pessoa</h1>
      </div>
    </div>
    <div class="px-6 pb-4 pt-1">
      <span class="text-body-2 text-medium-emphasis">
        Visualizando informações cadastrais
      </span>
    </div>
  </v-card>

  <v-main>
    <v-container class="pt-6">
      <v-progress-linear v-if="isLoading" indeterminate color="primary" />

      <v-alert v-else-if="error" type="error" class="mb-4" closable>
        {{ error instanceof Error ? error.message : 'Erro ao carregar dados' }}
        <template #append>
          <v-btn variant="text" size="small" @click="refetch()">Tentar novamente</v-btn>
        </template>
      </v-alert>

      <v-card v-else-if="person" variant="outlined" max-width="600" class="mx-auto">
        <v-card-title class="d-flex align-center justify-space-between">
          <div class="d-flex align-center ga-2">
            {{ person.fullName }}
            <v-chip
              :color="person.isActive ? 'success' : undefined"
              :variant="person.isActive ? 'tonal' : 'flat'"
              size="small"
              label
            >
              {{ person.isActive ? 'Ativo' : 'Inativo' }}
            </v-chip>
          </div>
          <div class="d-flex ga-1">
            <v-btn
              :icon="person.isActive ? 'mdi-toggle-switch-off-outline' : 'mdi-toggle-switch-outline'"
              variant="text"
              size="small"
              :loading="toggleStatusMutation.isPending.value"
              :aria-label="person.isActive ? 'Desativar pessoa' : 'Ativar pessoa'"
              @click="handleToggleStatus"
            />
            <v-btn
              icon="mdi-pencil"
              variant="text"
              size="small"
              aria-label="Editar pessoa"
              @click="dialogOpen = true"
            />
          </div>
        </v-card-title>

        <v-card-text>
          <v-list>
            <v-list-item prepend-icon="mdi-email-outline">
              <v-list-item-title>E-mail</v-list-item-title>
              <v-list-item-subtitle>{{ person.email }}</v-list-item-subtitle>
            </v-list-item>

            <v-list-item prepend-icon="mdi-card-account-details-outline">
              <v-list-item-title>CPF</v-list-item-title>
              <v-list-item-subtitle class="font-weight-regular" style="font-family: monospace;">{{ formatCpf(person.cpf) }}</v-list-item-subtitle>
            </v-list-item>

            <v-list-item prepend-icon="mdi-calendar">
              <v-list-item-title>Data de Nascimento</v-list-item-title>
              <v-list-item-subtitle>{{ formatDate(person.birthDate) }}</v-list-item-subtitle>
            </v-list-item>

            <v-list-item prepend-icon="mdi-phone">
              <v-list-item-title>Telefone</v-list-item-title>
              <v-list-item-subtitle>{{ formatPhone(person.phone) }}</v-list-item-subtitle>
            </v-list-item>

            <v-list-item prepend-icon="mdi-clock-outline">
              <v-list-item-title>Criado em</v-list-item-title>
              <v-list-item-subtitle>{{ formatDateTime(person.createdAt) }}</v-list-item-subtitle>
            </v-list-item>

            <v-list-item prepend-icon="mdi-update">
              <v-list-item-title>Atualizado em</v-list-item-title>
              <v-list-item-subtitle>{{ formatDateTime(person.updatedAt) }}</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card-text>

        <v-card-actions>
          <v-btn variant="text" prepend-icon="mdi-arrow-left" @click="router.push('/')">
            Voltar à listagem
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-container>
  </v-main>

  <PersonFormDialog
    v-model="dialogOpen"
    :person="person ?? null"
    :loading="updateMutation.isPending.value"
    @save="handleSave"
  />
</template>
