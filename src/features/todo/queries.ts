import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/vue-query";
import { fetchTodos, deleteTodo, createTodo } from "@/features/todo/api";
import { toast } from "vue-sonner";
import { computed, type MaybeRefOrGetter, toValue } from "vue";
import type { TodosResponse, TodoStatus } from "@/types";

interface TodoParams {
  page: number;
  limit: number;
  search: string;
  status: TodoStatus | "all";
}

// In Vue, we pass params as a Ref or Getter so it stays reactive
export const useTodos = (params: MaybeRefOrGetter<TodoParams>) => {
  return useQuery<TodosResponse>({
    queryKey: ["todos", computed(() => toValue(params))],
    queryFn: () => fetchTodos(toValue(params)),
    placeholderData: keepPreviousData,
  });
};

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    // confirm if it is working else use exactly what's in react project
    mutationFn: (id: string) => deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      toast.success("Task deleted");
    },
    onError: () => {
      toast.error("Could not delete task. Please try again.");
    },
  });
};

export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      toast.success("Task created successfully!");
    },
    onError: (error: any) => {
      toast.error(`Failed to create task: ${error.message}`);
    },
  });
};