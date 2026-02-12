import { useQuery } from '@tanstack/react-query'
import { fetchTodo } from '@/api/todos/find'
import { QUERY_KEYS } from '@/queries/todos'

type Options = {
  staleTime?: number
  enabled?: boolean
}

export const useTodo = (id: number, options?: Options) => {
  return useQuery({
    queryKey: QUERY_KEYS.find(id),
    queryFn: () => fetchTodo(id),
    enabled: !!id && (options?.enabled ?? true),
    ...options,
  })
}
