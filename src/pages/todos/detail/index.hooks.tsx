import { useParams } from 'react-router-dom'
import { useTodo } from '@/queries/todos/find'

export const useDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const todoId = Number(id)

  const { data: todo, isLoading, error } = useTodo(todoId, {
    staleTime: 60 * 1000,
  })

  return {
    todoId,
    todo,
    isLoading,
    error,
  }
}
