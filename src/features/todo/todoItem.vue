<script lang="ts" setup>
import { Copy, Trash2 } from "lucide-vue-next"
import { Button } from "@/components/ui/button"
import { RouterLink } from "vue-router"
import type { Todo } from "@/types"


interface Props {
  todo: Todo
  isDeleting?: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'duplicate', todo: Todo): void
  (e: 'delete', id: string): void
}>()
</script>

<template>
  <div
    class="p-4 border rounded-lg flex justify-between items-center bg-white shadow-sm hover:border-zinc-300 transition-all group relative"
  >
    <RouterLink
      :to="`/todo/${todo.id}`"
      class="flex-1 pr-4 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
    >
      <div class="flex items-center gap-2 mb-1">
        <h2 class="font-medium text-zinc-900 capitalize line-clamp-1">
          {{ todo.name }}
        </h2>
        <span
          v-if="todo.priority === 'HIGH'"
          class="text-[9px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold"
          aria-label="High Priority"
        >
          HIGH
        </span>
      </div>
      <p class="text-[10px] font-mono text-zinc-400">ID: {{ todo.id.slice(0, 8) }}...</p>
    </RouterLink>

    <div class="flex items-center gap-2">
      <span
        :class="[
          'text-[10px] font-bold uppercase px-2 py-1 rounded-full whitespace-nowrap',
          todo.status === 'DONE'
            ? 'bg-green-100 text-green-700'
            : 'bg-amber-100 text-amber-700',
        ]"
      >
        {{ todo.status }}
      </span>

      <Button
        variant="ghost"
        size="sm"
        class="text-zinc-400 hover:text-blue-600 h-8 w-8 p-0"
        @click.stop.prevent="emit('duplicate', todo)"
        :aria-label="`Duplicate task: ${todo.name}`"
      >
        <Copy class="w-4 h-4" aria-hidden="true" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        class="text-zinc-400 hover:text-red-600 hover:bg-red-50 h-8 w-8 p-0"
        @click.stop.prevent="emit('delete', todo.id)"
        :disabled="isDeleting"
        :aria-label="`Delete task: ${todo.name}`"
      >
        <Trash2 class="w-4 h-4" aria-hidden="true" />
      </Button>
    </div>
  </div>
</template>