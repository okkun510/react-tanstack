import { apiClient } from '@/api/client'
import type { Todo } from '@/domain/todos'

export const fetchTodos = (): Promise<Todo[]> => {
  return apiClient.get<Todo[]>('/todos?_limit=10')
}
