import { useQuery } from '@tanstack/react-query'
import { fetchTodos } from '@/api/todos/list'
import { QUERY_KEYS } from '@/queries/todos'

type Options = {
  staleTime?: number
  enabled?: boolean
}

export const useTodos = (options?: Options) => {
  return useQuery({
    queryKey: QUERY_KEYS.list(),
    queryFn: fetchTodos,
    ...options,
  })
}
