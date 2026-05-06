export type TodoStatus = 'DONE' | 'TODO' | 'IN_PROGRESS' | "CANCELLED"
export type Priority = 'HIGH' | 'MEDIUM' | 'LOW' | ''
export type NewTodo = Omit<Todo, 'id'>
export interface Todo {
  id: string
  name: string
  description: string
  priority: Exclude<Priority, ''>
  status: TodoStatus
}

export interface TodoMeta {
  total: number
  page: number
  limit: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}
export interface TodosResponse {
  data: Todo[]
  meta: TodoMeta
}

export interface TodoFormData {
  name: string
  description: string
  priority: Priority
}
