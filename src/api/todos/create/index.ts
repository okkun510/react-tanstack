import { apiClient } from '@/api/client'
import type { Todo, CreateTodoInput } from '@/domain/todos'

type CreateTodoBody = {
  title: string
  completed: boolean
  userId: number
}

export const createTodo = (input: CreateTodoInput): Promise<Todo> => {
  const body: CreateTodoBody = {
    title: input.title,
    completed: input.completed ?? false,
    userId: input.userId ?? 1,
  }
  return apiClient.post<Todo, CreateTodoBody>('/todos', body)
}
