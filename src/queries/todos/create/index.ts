import { useMutation } from '@tanstack/react-query'
import { createTodo } from '@/api/todos/create'

export const useCreateTodo = () => {
  return useMutation({
    mutationFn: createTodo,
  })
}
