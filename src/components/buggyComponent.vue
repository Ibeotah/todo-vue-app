<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  throw new Error("This is a Frontend Developer test crash! 🚀")
})
</script>

<template>
  <div class="p-10 text-center">
    Crashing the app for testing...
  </div>
</template>