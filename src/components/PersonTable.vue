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
  { title: 'Ações', key: 'actions', sortable: false, align: 'end' as const },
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
  <v-card variant="outlined" class="mb-6 pa-4">
    <v-row dense align="end">
      <v-col cols="12" sm="3">
        <label class="text-caption text-medium-emphasis d-block mb-1">Nome</label>
        <v-text-field
          v-model="localName"
          placeholder="Buscar por nome..."
          aria-label="Filtrar por nome"
          clearable
          density="compact"
          hide-details
          @keyup.enter="applyFilters"
        />
      </v-col>
      <v-col cols="12" sm="3">
        <label class="text-caption text-medium-emphasis d-block mb-1">E-mail</label>
        <v-text-field
          v-model="localEmail"
          placeholder="Buscar por e-mail..."
          aria-label="Filtrar por e-mail"
          clearable
          density="compact"
          hide-details
          @keyup.enter="applyFilters"
        />
      </v-col>
      <v-col cols="12" sm="2">
        <label class="text-caption text-medium-emphasis d-block mb-1">CPF</label>
        <v-text-field
          v-model="localCpf"
          placeholder="000.000.000-00"
          aria-label="Filtrar por CPF"
          clearable
          density="compact"
          hide-details
          @keyup.enter="applyFilters"
        />
      </v-col>
      <v-col cols="12" sm="2">
        <label class="text-caption text-medium-emphasis d-block mb-1">Status</label>
        <v-select
          v-model="localIsActive"
          :items="[
            { title: 'Todos', value: undefined },
            { title: 'Ativos', value: true },
            { title: 'Inativos', value: false },
          ]"
          placeholder="Todos"
          aria-label="Filtrar por status"
          density="compact"
          hide-details
        />
      </v-col>
      <v-col cols="12" sm="2" class="d-flex align-end">
        <v-btn color="primary" variant="flat" prepend-icon="mdi-magnify" block @click="applyFilters">
          Filtrar
        </v-btn>
      </v-col>
    </v-row>
  </v-card>

  <v-card variant="outlined" class="overflow-hidden">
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
      <span class="font-weight-medium">{{ item.fullName }}</span>
    </template>

    <template #item.cpf="{ item }">
      <span class="font-weight-regular" style="font-family: monospace;">{{ formatCpf(item.cpf) }}</span>
    </template>

    <template #item.birthDate="{ item }">
      {{ formatDate(item.birthDate) }}
    </template>

    <template #item.phone="{ item }">
      {{ formatPhone(item.phone) }}
    </template>

    <template #item.isActive="{ item }">
      <v-chip
        :color="item.isActive ? 'success' : undefined"
        :variant="item.isActive ? 'tonal' : 'flat'"
        size="small"
        label
      >
        <span
          class="rounded-circle d-inline-block mr-2"
          :style="{
            width: '6px',
            height: '6px',
            backgroundColor: item.isActive ? 'rgb(var(--v-theme-success))' : '#9e9e9e',
          }"
        />
        {{ item.isActive ? 'Ativo' : 'Inativo' }}
      </v-chip>
    </template>

    <template #item.actions="{ item }">
      <div class="d-flex justify-end">
        <v-menu>
          <template #activator="{ props }">
            <v-btn icon variant="text" size="small" v-bind="props" aria-label="Abrir menu de ações">
              <v-icon>mdi-dots-horizontal</v-icon>
            </v-btn>
          </template>
          <v-list density="compact" min-width="160">
            <v-list-item prepend-icon="mdi-eye-outline" title="Ver detalhes" :to="{ name: 'person-detail', params: { id: item.id } }" />
            <v-list-item prepend-icon="mdi-pencil" title="Editar" @click="emit('edit', item)" />
            <v-list-item
              :prepend-icon="item.isActive ? 'mdi-toggle-switch-off-outline' : 'mdi-toggle-switch-outline'"
              :title="item.isActive ? 'Desativar' : 'Ativar'"
              @click="emit('toggle-status', item)"
            />
            <v-list-item prepend-icon="mdi-delete" title="Excluir" class="text-error" @click="emit('delete', item)" />
          </v-list>
        </v-menu>
      </div>
    </template>
  </v-data-table-server>
  </v-card>
</template>
