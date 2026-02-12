import { apiClient } from '@/api/client'
import type { Todo } from '@/domain/todos'

export const fetchTodo = (id: number): Promise<Todo> => {
  return apiClient.get<Todo>(`/todos/${id}`)
}
