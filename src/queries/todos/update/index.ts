import { useMutation } from '@tanstack/react-query'
import { updateTodo } from '@/api/todos/update'
import type { UpdateTodoInput } from '@/domain/todos'

export const useUpdateTodo = () => {
  return useMutation({
    mutationFn: ({ id, input }: { id: number; input: UpdateTodoInput }) =>
      updateTodo(id, input),
  })
}
