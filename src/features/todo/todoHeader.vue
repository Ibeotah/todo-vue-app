<script lang="ts" setup>
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import CreateTodoForm from '@/features/todo/components/form/CreateTodoForm.vue'
import type { TodoFormData } from '@/types'

// Define Props for type safety
interface Props {
  totalTasks: number
  isOpen: boolean
}

const props = defineProps<Props>()

  const initialFormData = ref<TodoFormData | null>(null)
// Define Emits to bubble state changes back to parent
const emit = defineEmits<{
  (e: 'update:isOpen', value: boolean): void
  (e: 'openModal', value: any | null): void
  (e: 'success'): void
}>()

// Helper to handle the "New Task" button click
const handleOpenModal = () => {
  emit('openModal', null)
}

const handleSuccess = () => {
  emit('success')
}
</script>

<template>
  <div class="flex justify-between items-center">
    <div>
      <h1 class="text-2xl font-bold text-zinc-900">My Tasks</h1>
      <p class="text-sm text-zinc-500">{{ totalTasks }} tasks found</p>
    </div>

    <Dialog :open="props.isOpen" @update:open="emit('update:isOpen', $event)">
      <DialogTrigger as-child>
        <Button @click.prevent="handleOpenModal" class="gap-2 shadow-sm">
          <Plus :size="20" /> New Task
        </Button>
      </DialogTrigger>

      <DialogContent class="sm:max-w-[425px] overflow-hidden">
        <div class="mt-6 mb-[-16px]">
          <DialogHeader class="text-left">
            <DialogTitle class="text-xl font-bold">
              {{ initialFormData ? 'Duplicate Task' : 'Create New Task' }}
            </DialogTitle>
            <DialogDescription class="text-zinc-500">
              Fill in the details below to
              {{ initialFormData ? 'clone this' : 'add a new' }} task.
            </DialogDescription>
          </DialogHeader>
        </div>

        <CreateTodoForm
          :initial-data="initialFormData"
          :key="initialFormData ? JSON.stringify(initialFormData) : 'new'"
          @on-success="handleSuccess"
        />
      </DialogContent>
    </Dialog>
  </div>
</template>
