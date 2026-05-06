<script setup lang="ts">
import { Toaster } from "@/components/ui/sonner"
import ErrorBoundary from "@/components/errorBoundary.vue"
</script>

<template>
  <ErrorBoundary>
    <Toaster position="top-center" rich-colors />
    
    <router-view />
  </ErrorBoundary>
</template>