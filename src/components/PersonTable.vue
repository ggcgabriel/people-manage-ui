<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Person, PaginationMeta, PersonFilters } from '../types/person'
import { formatCpf } from '../utils/cpf'
import { formatDate, formatPhone } from '../utils/formatters'

const props = defineProps<{
  persons: Person[]
  loading: boolean
  meta: PaginationMeta | null
  filters: PersonFilters
}>()

const emit = defineEmits<{
  create: []
  edit: [person: Person]
  delete: [person: Person]
  'toggle-status': [person: Person]
  'update:filters': [filters: Partial<PersonFilters>]
}>()

const headers = [
  { title: 'Nome Completo', key: 'fullName', sortable: false },
  { title: 'E-mail', key: 'email', sortable: false },
  { title: 'CPF', key: 'cpf', sortable: false },
  { title: 'Data de Nascimento', key: 'birthDate', sortable: false },
  { title: 'Telefone', key: 'phone', sortable: false },
  { title: 'Status', key: 'isActive', sortable: false },
  { title: 'Ações', key: 'actions', sortable: false },
]

const totalItems = computed(() => props.meta?.total ?? 0)

const localName = ref(props.filters.name ?? '')
const localEmail = ref(props.filters.email ?? '')
const localCpf = ref(props.filters.cpf ?? '')
const localIsActive = ref<boolean | undefined>(props.filters.isActive)

function applyFilters() {
  emit('update:filters', {
    name: localName.value || undefined,
    email: localEmail.value || undefined,
    cpf: localCpf.value || undefined,
    isActive: localIsActive.value,
    page: 1,
  })
}

function onUpdateOptions(options: { page: number; itemsPerPage: number }) {
  emit('update:filters', { page: options.page, limit: options.itemsPerPage })
}
</script>

<template>
  <v-card variant="outlined" class="mb-4 pa-4">
    <v-row dense align="center">
      <v-col cols="12" sm="3">
        <v-text-field
          v-model="localName"
          label="Nome"
          aria-label="Filtrar por nome"
          clearable
          density="compact"
          hide-details
          @keyup.enter="applyFilters"
        />
      </v-col>
      <v-col cols="12" sm="3">
        <v-text-field
          v-model="localEmail"
          label="E-mail"
          aria-label="Filtrar por e-mail"
          clearable
          density="compact"
          hide-details
          @keyup.enter="applyFilters"
        />
      </v-col>
      <v-col cols="12" sm="2">
        <v-text-field
          v-model="localCpf"
          label="CPF"
          aria-label="Filtrar por CPF"
          clearable
          density="compact"
          hide-details
          @keyup.enter="applyFilters"
        />
      </v-col>
      <v-col cols="12" sm="2">
        <v-select
          v-model="localIsActive"
          :items="[
            { title: 'Todos', value: undefined },
            { title: 'Ativos', value: true },
            { title: 'Inativos', value: false },
          ]"
          label="Status"
          aria-label="Filtrar por status"
          density="compact"
          hide-details
        />
      </v-col>
      <v-col cols="12" sm="2" class="d-flex justify-end">
        <v-btn color="orange" variant="flat" prepend-icon="mdi-magnify" @click="applyFilters">
          Filtrar
        </v-btn>
      </v-col>
    </v-row>
  </v-card>

  <div class="mb-4">
    <v-btn color="primary" variant="outlined" prepend-icon="mdi-plus" @click="emit('create')">
      Criar Pessoa
    </v-btn>
  </div>

  <v-data-table-server
    :headers="headers"
    :items="persons"
    :items-length="totalItems"
    :loading="loading"
    :page="filters.page"
    :items-per-page="filters.limit"
    no-data-text="Nenhuma pessoa cadastrada"
    loading-text="Carregando..."
    items-per-page-text="Pessoas por página"
    @update:options="onUpdateOptions"
  >
    <template #item.fullName="{ item }">
      <router-link :to="{ name: 'person-detail', params: { id: item.id } }" class="text-primary text-decoration-none">
        {{ item.fullName }}
      </router-link>
    </template>

    <template #item.cpf="{ item }">
      {{ formatCpf(item.cpf) }}
    </template>

    <template #item.birthDate="{ item }">
      {{ formatDate(item.birthDate) }}
    </template>

    <template #item.phone="{ item }">
      {{ formatPhone(item.phone) }}
    </template>

    <template #item.isActive="{ item }">
      <div class="d-flex align-center">
        <v-switch
          :model-value="item.isActive"
          :aria-label="`Alternar status de ${item.fullName}`"
          color="success"
          density="compact"
          hide-details
          @update:model-value="emit('toggle-status', item)"
        />
        <span :class="item.isActive ? 'text-success' : 'text-grey'" class="ml-2 text-body-2 font-weight-medium">
          {{ item.isActive ? 'Ativo' : 'Inativo' }}
        </span>
      </div>
    </template>

    <template #item.actions="{ item }">
      <v-btn
        icon
        size="small"
        color="orange"
        variant="flat"
        class="mr-1"
        aria-label="Editar pessoa"
        @click="emit('edit', item)"
      >
        <v-icon>mdi-pencil</v-icon>
      </v-btn>
      <v-btn
        icon
        size="small"
        color="red"
        variant="flat"
        aria-label="Excluir pessoa"
        @click="emit('delete', item)"
      >
        <v-icon>mdi-delete</v-icon>
      </v-btn>
    </template>
  </v-data-table-server>
</template>
