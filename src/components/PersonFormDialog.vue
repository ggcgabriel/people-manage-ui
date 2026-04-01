<script setup lang="ts">
import { watch } from 'vue'
import type { Person } from '../types/person'
import { usePersonForm } from '../composables/usePersonForm'

const props = defineProps<{
  modelValue: boolean
  person?: Person | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  save: [data: { fullName: string; email: string; cpf: string; birthDate: string; phone: string }]
}>()

const { formData, errors, isEditing, validate, reset, loadPerson } = usePersonForm()

watch(
  () => props.modelValue,
  (open) => {
    if (!open) return
    if (props.person) {
      loadPerson(props.person)
      return
    }
    reset()
  },
)

function close() {
  emit('update:modelValue', false)
}

function handleSave() {
  if (!validate()) return
  emit('save', { ...formData })
  close()
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="600" persistent @update:model-value="emit('update:modelValue', $event)">
    <v-card>
      <v-card-title>{{ isEditing ? 'Editar Pessoa' : 'Nova Pessoa' }}</v-card-title>

      <v-card-text>
        <v-container>
          <v-row>
            <v-col cols="12">
              <v-text-field
                v-model="formData.fullName"
                label="Nome Completo"
                :error-messages="errors.fullName"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="formData.email"
                label="E-mail"
                type="email"
                :error-messages="errors.email"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="formData.cpf"
                label="CPF"
                :error-messages="errors.cpf"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="formData.birthDate"
                label="Data de Nascimento"
                type="date"
                :error-messages="errors.birthDate"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="formData.phone"
                label="Telefone"
                :error-messages="errors.phone"
              />
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="close">Cancelar</v-btn>
        <v-btn color="primary" variant="flat" @click="handleSave">Salvar</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
