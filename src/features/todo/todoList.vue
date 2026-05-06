<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useTodos, useDeleteTodo } from './queries'
import { useDebounceFn } from '@vueuse/core' 
import { Button } from '@/components/ui/button'
import type { Todo, TodoFormData } from '@/types'
import TodoHeader from './todoHeader.vue'
import TodoFilters from './todoFilters.vue'
import TodoTaskList from './todoTaskList.vue'

// 1. Local UI State 
const isOpen = ref(false)
const initialFormData = ref<TodoFormData | null>(null)
const search = ref('')
const debouncedSearch = ref('')
const filter = ref<'all' | 'completed' | 'in-progress' | 'todo' | 'cancelled'>('all')
const currentPage = ref(1)

// 2. Data Fetching
// Mapping your filter logic to the API status
const statusParam = computed(() => {
  if (filter.value === 'completed') return 'DONE'
  if (filter.value === 'in-progress') return 'IN_PROGRESS'
  if (filter.value === 'todo') return 'TODO'
  if (filter.value === 'cancelled') return 'CANCELLED'
  return 'all'
})

const { data, isLoading, isError, error } = useTodos(
  computed(() => ({
    page: currentPage.value,
    limit: 10,
    search: debouncedSearch.value,
    status: statusParam.value,
  })),
)
// 
const deleteMutation = useDeleteTodo()

// 3. Derived Data (Replacing local variables)
const todos = computed(() => data.value?.data ?? [])

const totalPages = computed(() => data.value?.meta?.totalPages ?? 1)
const totalTasks = computed(() => data.value?.meta?.total ?? 0)

const updateSearch = useDebounceFn((val: string) => {
  debouncedSearch.value = val
  currentPage.value = 1
}, 300)

watch(search, (newValue) => {
  updateSearch(newValue)
})

// 5. Handlers
const handleDelete = (id: string) => {
  if (window.confirm('Are you sure you want to delete this task?')) {
    deleteMutation.mutate(id)
  }
}

const openModalWithContext = (todo: Todo | null = null) => {
  initialFormData.value = todo
    ? {
        name: `${todo.name} (Copy)`,
        description: todo.description,
        priority: todo.priority,
      }
    : null
  isOpen.value = true
}

const handleSuccess = () => {
  isOpen.value = false
  currentPage.value = 1
  initialFormData.value = null
}
const handleRetry = () => {
  window.location.reload()
}


</script>

<template>
  <!-- 1. LOADING STATE -->
  <div v-if="isLoading" class="flex flex-col items-center justify-center min-h-[400px]">
    <p class="text-zinc-500 animate-pulse">Loading todos...</p>
  </div>

  <!-- 2. ERROR STATE -->
  <div
    v-else-if="isError"
    class="flex flex-col items-center justify-center min-h-[400px] space-y-4"
  >
    <p class="text-red-500 font-medium">{{ error?.message || 'Failed to load tasks' }}</p>
    <Button variant="outline" size="sm" @click="handleRetry"> Retry </Button>
  </div>

  <!-- 3. SUCCESS STATE -->
  <div v-else class="max-w-3xl mx-auto mt-10 space-y-6 px-4 pb-20">
    <TodoHeader
      v-model:is-open="isOpen"
      :total-tasks="totalTasks"
      @open-modal="openModalWithContext"
      @success="handleSuccess"
    />
    <!--  -->
    <hr class="border-zinc-100" />

    <!-- SEARCH & FILTER SECTION -->

    <TodoFilters
      v-model:search-query="search"
      v-model:status-filter="filter"
      @filter-change="currentPage = 1"
    />

    <!-- TODO LIST SECTION -->

    <TodoTaskList
      :todos="todos"
      :is-deleting="deleteMutation.isPending.value"
      @duplicate="openModalWithContext"
      @delete="handleDelete"
    />
    <!-- --- PAGINATION -->

    <div v-if="totalPages > 1" class="flex flex-row justify-center items-center gap-4 mt-8">
      <Button variant="outline" size="sm" :disabled="currentPage === 1" @click="currentPage--">
        Prev
      </Button>

      <span class="text-xs font-medium text-zinc-500"> {{ currentPage }} / {{ totalPages }} </span>

      <Button
        variant="outline"
        size="sm"
        :disabled="currentPage === totalPages"
        @click="currentPage++"
      >
        Next
      </Button>
    </div>
  </div>
</template>
