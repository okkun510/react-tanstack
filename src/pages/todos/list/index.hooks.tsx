import { useTodos } from '@/queries/todos/list'

export const useListPage = () => {
  const { data: todos, isLoading, error } = useTodos({
    staleTime: 5 * 60 * 1000,
  })

  return {
    todos,
    isLoading,
    error,
  }
}
