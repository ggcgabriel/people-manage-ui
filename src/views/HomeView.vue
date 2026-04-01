<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Person, PersonFormData, PersonFilters } from '../types/person'
import { usePersons } from '../composables/usePersons'
import { useSnackbar } from '../composables/useSnackbar'
import PersonTable from '../components/PersonTable.vue'
import PersonFormDialog from '../components/PersonFormDialog.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const {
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
} = usePersons()

const { snackbar, showSuccess, showError } = useSnackbar()

const dialogOpen = ref(false)
const selectedPerson = ref<Person | null>(null)

const confirmOpen = ref(false)
const personToDelete = ref<Person | null>(null)

const saving = computed(() =>
  createMutation.isPending.value || updateMutation.isPending.value
)

function openCreate() {
  selectedPerson.value = null
  dialogOpen.value = true
}

function openEdit(person: Person) {
  selectedPerson.value = person
  dialogOpen.value = true
}

function openDelete(person: Person) {
  personToDelete.value = person
  confirmOpen.value = true
}

function updateFilters(partial: Partial<PersonFilters>) {
  Object.assign(filters, partial)
}

async function handleToggleStatus(person: Person) {
  try {
    await toggleStatusMutation.mutateAsync(person.id)
    showSuccess(`Status de ${person.fullName} alterado com sucesso`)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao alterar status'
    showError(message)
  }
}

async function handleSave(data: PersonFormData) {
  try {
    if (selectedPerson.value) {
      await updateMutation.mutateAsync({ id: selectedPerson.value.id, data, original: selectedPerson.value })
      showSuccess('Pessoa atualizada com sucesso')
    } else {
      await createMutation.mutateAsync(data)
      showSuccess('Pessoa criada com sucesso')
    }
    dialogOpen.value = false
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro inesperado'
    showError(message)
  }
}

async function handleConfirmDelete() {
  if (!personToDelete.value) return
  try {
    await deleteMutation.mutateAsync(personToDelete.value.id)
    confirmOpen.value = false
    showSuccess('Pessoa excluída com sucesso')
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao excluir pessoa'
    showError(message)
  }
}
</script>

<template>
  <v-app-bar color="primary" density="default">
    <v-app-bar-title>Cadastro de Pessoas</v-app-bar-title>
    <v-spacer />
    <v-btn icon>
      <v-avatar color="orange" size="36">
        <v-icon>mdi-account</v-icon>
      </v-avatar>
    </v-btn>
  </v-app-bar>

  <v-main>
    <v-container>
      <v-alert v-if="error" type="error" class="mb-4" closable>
        {{ error instanceof Error ? error.message : 'Erro ao carregar dados' }}
        <template #append>
          <v-btn variant="text" size="small" @click="refetch()">Tentar novamente</v-btn>
        </template>
      </v-alert>

      <PersonTable
        :persons="persons"
        :loading="loading"
        :meta="meta"
        :filters="filters"
        @create="openCreate"
        @edit="openEdit"
        @delete="openDelete"
        @toggle-status="handleToggleStatus"
        @update:filters="updateFilters"
      />
    </v-container>
  </v-main>

  <PersonFormDialog
    v-model="dialogOpen"
    :person="selectedPerson"
    :loading="saving"
    @save="handleSave"
  />

  <ConfirmDialog
    v-model="confirmOpen"
    title="Excluir Pessoa"
    :message="`Deseja realmente excluir ${personToDelete?.fullName ?? 'esta pessoa'}?`"
    :loading="deleteMutation.isPending.value"
    @confirm="handleConfirmDelete"
  />

  <v-snackbar v-model="snackbar.show" :color="snackbar.color" :timeout="3000">
    {{ snackbar.message }}
  </v-snackbar>
</template>
