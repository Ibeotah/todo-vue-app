<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-vue-next"

// State management
const hasError = ref(false)
const errorObject = ref<Error | null>(null)

// The Vue equivalent of getDerivedStateFromError & componentDidCatch
onErrorCaptured((err, instance, info) => {
  console.error("ErrorBoundary caught an error:", err, instance, info)
  
  hasError.value = true
  errorObject.value = err as Error
  
  // Returning false prevents the error from bubbling up to the global handler
  return false 
})

const resetApp = () => {
  window.location.href = "/"
}
</script>

<template>
  <div 
    v-if="hasError" 
    class="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-red-50"
  >
    <AlertCircle :size="60" class="text-red-500 mb-4" />
    
    <h1 class="text-2xl font-bold text-red-900 mb-2">
      Something went wrong
    </h1>
    
    <p class="text-red-600 mb-6 max-w-md">
      {{ errorObject?.message || "An unexpected frontend error occurred." }}
    </p>
    
    <Button
      variant="destructive"
      @click="resetApp"
    >
      Reset App & Return Home
    </Button>
  </div>

  <slot v-else />
</template>