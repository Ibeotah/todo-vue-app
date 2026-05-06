<script lang="ts" setup>
import { Search, Filter } from "lucide-vue-next"
import { Input } from "@/components/ui/input"

interface Props {
  searchQuery: string
  statusFilter: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:searchQuery', value: string): void
  (e: 'update:statusFilter', value: string): void
  (e: 'filterChange'): void
}>()
</script>

<template>
  <div class="flex flex-col sm:flex-row gap-3">
    <!-- Search Input -->
    <div class="relative flex-1">
      <Search class="absolute left-3 top-3 text-zinc-400 w-4 h-4" />
      <label for="search-tasks" class="sr-only">Search tasks</label>
      <Input
        id="search-tasks"
        placeholder="Search across 2000+ tasks..."
        class="pl-10"
        :model-value="props.searchQuery"
        @update:model-value="(val) => emit('update:searchQuery', String(val))"
      />
    </div>

    <!-- Status Dropdown -->
    <div class="flex items-center gap-2 border rounded-md px-3 bg-white">
      <Filter class="text-zinc-400 w-4 h-4" />
      <label for="status-filter" class="sr-only">Filter by status</label>
      <select
        id="status-filter"
        class="py-2 outline-none text-sm bg-transparent w-full sm:w-auto cursor-pointer"
        :value="props.statusFilter"
        @change="(e) => {
          emit('update:statusFilter', (e.target as HTMLSelectElement).value);
          emit('filterChange');
        }"
      >
        <option value="all">All Status</option>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>
  </div>
</template>