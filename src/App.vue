<script setup lang="ts">
import { provideSnackbar } from './composables/useSnackbar'

provideSnackbar()
</script>

<template>
  <v-app>
    <router-view />
  </v-app>
</template>
