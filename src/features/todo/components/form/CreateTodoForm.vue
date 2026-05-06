<script setup lang="ts">
import { ref, computed, onMounted, useId } from 'vue'
import { useCreateTodo } from '@/features/todo/queries'
import type { Todo, Priority, TodoFormData } from '@/types'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const props = defineProps<{ 
  initialData?: TodoFormData | Partial<Todo> | null 
}>()

// 2. Emits Definition (Replacing onSuccess callback)
const emit = defineEmits<{
  (e: 'onSuccess'): void
}>()

// 3. State Management (Replacing useState)
const taskName = ref(props.initialData?.name || '')
const description = ref(props.initialData?.description || '')
const priority = ref<Priority>(props.initialData?.priority || 'LOW')

// 4. Accessibility & Refs (Replacing useId and useRef)
const nameId = useId()
const descId = useId()
const priorityId = useId()
const nameInputRef = ref<InstanceType<typeof Input> | null>(null)

// 5. Constants & Mutations
const MAX_DESCRIPTION = 120
const createMutation = useCreateTodo()

// 6. Derived State (Replacing useMemo/logic)
const isOverLimit = computed(() => description.value.length > MAX_DESCRIPTION)
const isInvalid = computed(() => {
  return !taskName.value.trim() || isOverLimit.value || createMutation.isPending.value
})

// 7. Handlers (Replacing handleSubmit)
const handleSubmit = async () => {
  if (isInvalid.value) return

  createMutation.mutate(
    {
      name: taskName.value,
      description: description.value,
      priority: priority.value as Exclude<Priority, "">,
      status: 'TODO',
    },
    {
      onSuccess: () => {
        emit('onSuccess') // Trigger the parent event
        taskName.value = ''
        description.value = ''
        priority.value = 'LOW'

        // Auto-focus the input after success
        nameInputRef.value?.$el?.querySelector('input')?.focus()
      },
    },
  )
}

// Optional: Focus the input when the form mounts
onMounted(() => {
  nameInputRef.value?.$el?.querySelector('input')?.focus()
})
</script>

<template>
  <form
    @submit.prevent="handleSubmit"
    class="flex flex-col gap-6 mb-8 mt-8"
    aria-labelledby="form-title"
  >
    <h2 id="form-title" class="sr-only">Create a new task</h2>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="md:col-span-3 space-y-2">
        <Label :for="nameId">Task Name</Label>
        <Input
          :id="nameId"
          ref="nameInputRef"
          placeholder="e.g., Design system audit"
          v-model="taskName"
          :disabled="createMutation.isPending.value"
          required
          aria-required="true"
        />
      </div>

      <div class="space-y-2">
        <Label :for="priorityId">Priority</Label>
        <Select v-model="priority" :disabled="createMutation.isPending.value">
          <SelectTrigger :id="priorityId" aria-label="Select Priority">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="LOW">Low</SelectItem>
            <SelectItem value="MEDIUM">Medium</SelectItem>
            <SelectItem value="HIGH">High</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>

    <div class="space-y-2">
      <div class="flex justify-between items-center">
        <Label :for="descId">Description (Optional)</Label>
        <span
          aria-live="polite"
          :class="['text-xs', isOverLimit ? 'text-destructive font-bold' : 'text-muted-foreground']"
        >
          {{ description.length }} / {{ MAX_DESCRIPTION }}
          <span v-if="isOverLimit" class="sr-only">. Limit exceeded.</span>
        </span>
      </div>
      <Textarea
        :id="descId"
        placeholder="Describe the goal..."
        v-model="description"
        :disabled="createMutation.isPending.value"
        :aria-invalid="isOverLimit"
        :class="[
          'resize-none min-h-[100px]',
          isOverLimit ? 'border-destructive focus-visible:ring-destructive' : '',
        ]"
      />
    </div>

    <Button
      type="submit"
      :disabled="isInvalid"
      class="w-full"
      :aria-busy="createMutation.isPending.value"
    >
      {{ createMutation.isPending.value ? 'Adding...' : 'Add Task' }}
    </Button>
  </form>
</template>
