import axios from "axios";
import type { Todo, NewTodo, TodoStatus, TodosResponse } from "@/types";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Define an interface for the fetch parameters for better TS support
interface FetchTodosParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: TodoStatus | "all" | "";
}



export const fetchTodos = async ({ 
  page = 1, 
  limit = 10, 
  search = "", 
  status = "" 
}: FetchTodosParams): Promise<TodosResponse> => {
  const response = await axios.get(`${BASE_URL}/tasks`, {
    params: {
      page,
      limit,
      search: search || undefined,
      status: (status === "all" || !status) ? undefined : status,
    },
  });
  return response.data;
};

export const createTodo = async (newTodo: NewTodo): Promise<Todo> => {
  const response = await axios.post(`${BASE_URL}/tasks`, newTodo);
  return response.data;
};

export const deleteTodo = async (id: string): Promise<{ success: boolean }> => {
  const response = await axios.delete(`${BASE_URL}/tasks/${id}`);
  return response.data;
};