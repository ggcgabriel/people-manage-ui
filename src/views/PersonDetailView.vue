<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { useRouter } from 'vue-router'
import { personService } from '../services/personService'
import { formatCpf } from '../utils/cpf'
import { formatDate, formatPhone } from '../utils/formatters'

const props = defineProps<{ id: string }>()
const router = useRouter()

const { data: person, isLoading, error } = useQuery({
  queryKey: ['person', props.id],
  queryFn: () => personService.getById(props.id),
})
</script>

<template>
  <v-app-bar color="primary" density="default">
    <v-btn icon="mdi-arrow-left" aria-label="Voltar" @click="router.push('/')" />
    <v-app-bar-title>Detalhes da Pessoa</v-app-bar-title>
  </v-app-bar>

  <v-main>
    <v-container>
      <v-progress-linear v-if="isLoading" indeterminate color="primary" />

      <v-alert v-else-if="error" type="error" class="mb-4">
        {{ error instanceof Error ? error.message : 'Erro ao carregar dados' }}
        <template #append>
          <v-btn variant="text" @click="router.push('/')">Voltar</v-btn>
        </template>
      </v-alert>

      <v-card v-else-if="person" max-width="600" class="mx-auto">
        <v-card-title class="d-flex align-center">
          {{ person.fullName }}
          <v-chip
            :color="person.isActive ? 'success' : 'grey'"
            size="small"
            class="ml-2"
          >
            {{ person.isActive ? 'Ativo' : 'Inativo' }}
          </v-chip>
        </v-card-title>

        <v-card-text>
          <v-list>
            <v-list-item prepend-icon="mdi-email-outline">
              <v-list-item-title>E-mail</v-list-item-title>
              <v-list-item-subtitle>{{ person.email }}</v-list-item-subtitle>
            </v-list-item>

            <v-list-item prepend-icon="mdi-card-account-details-outline">
              <v-list-item-title>CPF</v-list-item-title>
              <v-list-item-subtitle>{{ formatCpf(person.cpf) }}</v-list-item-subtitle>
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
              <v-list-item-subtitle>{{ formatDate(person.createdAt) }}</v-list-item-subtitle>
            </v-list-item>

            <v-list-item prepend-icon="mdi-update">
              <v-list-item-title>Atualizado em</v-list-item-title>
              <v-list-item-subtitle>{{ formatDate(person.updatedAt) }}</v-list-item-subtitle>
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
</template>
