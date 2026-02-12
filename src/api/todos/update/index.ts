import { apiClient } from '@/api/client'
import type { Todo, UpdateTodoInput } from '@/domain/todos'

export const updateTodo = (id: number, input: UpdateTodoInput): Promise<Todo> => {
  return apiClient.put<Todo, UpdateTodoInput>(`/todos/${id}`, input)
}
