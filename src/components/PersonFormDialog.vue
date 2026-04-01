<script setup lang="ts">
import { ref, watch } from 'vue'
import { vMaska } from 'maska/vue'
import type { Person, PersonFormData } from '../types/person'
import { usePersonForm, rules } from '../composables/usePersonForm'
import { sanitizeCpf } from '../utils/cpf'

const props = defineProps<{
  modelValue: boolean
  person?: Person | null
  loading?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  save: [data: PersonFormData]
}>()

const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)
const { formData, isEditing, reset, loadPerson } = usePersonForm()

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

async function handleSave() {
  const result = await formRef.value?.validate()
  if (!result?.valid) return
  emit('save', {
    ...formData,
    cpf: sanitizeCpf(formData.cpf),
  })
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="600" persistent @update:model-value="emit('update:modelValue', $event)">
    <v-card>
      <v-card-title>{{ isEditing ? 'Editar Pessoa' : 'Nova Pessoa' }}</v-card-title>

      <v-card-text>
        <v-form ref="formRef">
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-text-field
                  v-model="formData.fullName"
                  label="Nome Completo"
                  :rules="rules.fullName"
                />
              </v-col>

              <v-col cols="12" md="6">
                <v-text-field
                  v-model="formData.email"
                  label="E-mail"
                  type="email"
                  :rules="rules.email"
                />
              </v-col>

              <v-col cols="12" md="6">
                <v-text-field
                  v-model="formData.cpf"
                  v-maska="'###.###.###-##'"
                  label="CPF"
                  placeholder="000.000.000-00"
                  :rules="rules.cpf"
                />
              </v-col>

              <v-col cols="12" md="6">
                <v-text-field
                  v-model="formData.birthDate"
                  label="Data de Nascimento"
                  type="date"
                  :rules="rules.birthDate"
                />
              </v-col>

              <v-col cols="12" md="6">
                <v-text-field
                  v-model="formData.phone"
                  v-maska="'(##) #####-####'"
                  label="Telefone"
                  placeholder="(00) 00000-0000"
                  :rules="rules.phone"
                />
              </v-col>
            </v-row>
          </v-container>
        </v-form>
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" :disabled="loading" @click="close">Cancelar</v-btn>
        <v-btn color="primary" variant="flat" :loading="loading" @click="handleSave">Salvar</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
