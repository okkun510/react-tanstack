export const QUERY_KEYS = {
  list: () => ['todos'] as const,
  find: (id: number) => ['todos', id] as const,
}
