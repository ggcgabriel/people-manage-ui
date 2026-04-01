<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Person, PersonFormData } from '../types/person'
import { usePersons } from '../composables/usePersons'
import { useSnackbar } from '../composables/useSnackbar'
import PersonTable from '../components/PersonTable.vue'
import PersonFormDialog from '../components/PersonFormDialog.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const { persons, loading, createMutation, updateMutation, deleteMutation } = usePersons()
const { snackbar, showSuccess, showError } = useSnackbar()

const dialogOpen = ref(false)
const selectedPerson = ref<Person | null>(null)

const confirmOpen = ref(false)
const personToDelete = ref<Person | null>(null)

const personsList = computed(() => persons.value ?? [])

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

async function handleSave(data: PersonFormData) {
  try {
    if (selectedPerson.value) {
      await updateMutation.mutateAsync({ id: selectedPerson.value.id, data })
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
    <v-btn icon="mdi-plus" @click="openCreate" />
  </v-app-bar>

  <v-main>
    <v-container>
      <PersonTable
        :persons="personsList"
        :loading="loading"
        @edit="openEdit"
        @delete="openDelete"
      />
    </v-container>
  </v-main>

  <PersonFormDialog
    v-model="dialogOpen"
    :person="selectedPerson"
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
