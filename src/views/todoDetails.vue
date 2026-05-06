<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import axios from 'axios'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { 
  ArrowLeft, 
  CheckCircle2, 
  Circle 
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

// Get the ID from the route params
const id = computed(() => route.params.id as string)

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const fetchTodoById = async (todoId: string) => {
  const { data } = await axios.get(`${BASE_URL}/tasks/${todoId}`)
  return data
}

// Vue Query implementation
const { data: todo, isLoading, isError } = useQuery({
  queryKey: ["todo", id],
  queryFn: () => fetchTodoById(id.value),
  enabled: computed(() => !!id.value),
})

const navigateHome = () => router.push("/")
</script>

<template>
  <div 
    v-if="isLoading" 
    class="flex justify-center mt-20 animate-pulse" 
    role="status" 
    aria-live="polite"
  >
    Loading Todo details...
  </div>

  <div v-else-if="isError || !todo" class="text-center mt-20 text-red-500" role="alert">
    <p>Error: Could not find that todo item.</p>
    <Button
      variant="outline"
      class="mt-4"
      @click="navigateHome"
    >
      Return Home
    </Button>
  </div>

  <main v-else class="max-w-2xl mx-auto mt-10 p-4">
    <Button
      variant="ghost"
      class="mb-6 flex items-center gap-2"
      @click="navigateHome"
      aria-label="Back to Task Dashboard"
    >
      <ArrowLeft :size="20" aria-hidden="true" /> 
      Back to Dashboard
    </Button>

    <Card class="border-t-4 border-t-zinc-900 shadow-md">
      <CardHeader class="bg-zinc-50/50">
        <div class="flex justify-between items-center">
          <CardTitle class="text-xl font-bold capitalize">
            {{ todo.name }}
          </CardTitle>
          <div class="text-2xl" :aria-label="`Status: ${todo.status}`">
            <CheckCircle2
              v-if="todo.status === 'DONE'"
              class="text-green-500"
              title="Completed"
              aria-hidden="true"
            />
            <Circle
              v-else
              class="text-zinc-300"
              title="Pending"
              aria-hidden="true"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent class="pt-6 space-y-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <section aria-labelledby="status-heading">
            <h3 id="status-heading" class="text-xs uppercase tracking-wider text-zinc-400 font-bold mb-1">
              Current Status
            </h3>
            <p :class="['font-medium', todo.status === 'DONE' ? 'text-green-600' : 'text-amber-600']">
              {{ todo.status }}
            </p>
          </section>

          <section aria-labelledby="id-heading">
            <h3 id="id-heading" class="text-xs uppercase tracking-wider text-zinc-400 font-bold mb-1">
              Todo ID
            </h3>
            <p class="font-mono text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded w-fit">
              {{ todo.id }}
            </p>
          </section>

          <section v-if="todo.description" aria-labelledby="desc-heading">
            <h3 id="desc-heading" class="text-xs uppercase tracking-wider text-zinc-400 font-bold mb-1">
              Description
            </h3>
            <p class="text-zinc-700">{{ todo.description }}</p>
          </section>

          <section v-if="todo.priority" aria-labelledby="priority-heading">
            <h3 id="priority-heading" class="text-xs uppercase tracking-wider text-zinc-400 font-bold mb-1">
              Priority
            </h3>
            <p class="text-zinc-700">{{ todo.priority }}</p>
          </section>
        </div>
      </CardContent>

      <CardFooter class="bg-zinc-50/50 border-t py-3 text-[10px] text-zinc-400">
        System Data: Fetched from api.oluwasetemi.dev
      </CardFooter>
    </Card>
  </main>
</template>