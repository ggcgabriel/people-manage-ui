<script setup lang="ts">
import type { Person } from '../types/person'
import { formatCpf } from '../utils/cpf'
import { formatDate, formatPhone } from '../utils/formatters'

defineProps<{
  persons: Person[]
  loading: boolean
}>()

defineEmits<{
  edit: [person: Person]
  delete: [person: Person]
}>()

const headers = [
  { title: 'Nome Completo', key: 'fullName' },
  { title: 'E-mail', key: 'email' },
  { title: 'CPF', key: 'cpf' },
  { title: 'Data de Nascimento', key: 'birthDate' },
  { title: 'Telefone', key: 'phone' },
  { title: 'Ações', key: 'actions', sortable: false },
]
</script>

<template>
  <v-data-table
    :headers="headers"
    :items="persons"
    :loading="loading"
    no-data-text="Nenhuma pessoa cadastrada"
    loading-text="Carregando..."
    items-per-page-text="Itens por página"
  >
    <template #item.cpf="{ item }">
      {{ formatCpf(item.cpf) }}
    </template>

    <template #item.birthDate="{ item }">
      {{ formatDate(item.birthDate) }}
    </template>

    <template #item.phone="{ item }">
      {{ formatPhone(item.phone) }}
    </template>

    <template #item.actions="{ item }">
      <v-btn icon="mdi-pencil" variant="text" size="small" @click="$emit('edit', item)" />
      <v-btn icon="mdi-delete" variant="text" size="small" color="red" @click="$emit('delete', item)" />
    </template>
  </v-data-table>
</template>
