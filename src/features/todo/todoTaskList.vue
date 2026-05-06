<script lang="ts" setup>
import TodoItem from "@/features/todo/todoItem.vue"
import type { Todo } from "@/types"
interface Props {
  todos: Todo[];
  isDeleting?: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'duplicate', todo: any): void
  (e: 'delete', id: string): void
}>()
</script>

<template>
  <ul class="grid gap-3 list-none" aria-label="Todo tasks">
    <li v-for="todo in todos" :key="todo.id">
      <TodoItem 
        :todo="todo" 
        :is-deleting="isDeleting"
        @duplicate="emit('duplicate', $event)"
        @delete="emit('delete', $event)"
      />
    </li>

    <li v-if="todos.length === 0">
      <p class="text-center text-zinc-400 py-10">No tasks found for this search.</p>
    </li>
  </ul>
</template>