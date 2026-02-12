import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { useTodo } from '@/queries/todos/find'
import { useUpdateTodo } from '@/queries/todos/update'
import { QUERY_KEYS } from '@/queries/todos'

export const useUpdatePage = () => {
  const { id } = useParams<{ id: string }>()
  const todoId = Number(id)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: todo, isLoading, error } = useTodo(todoId)
  const { mutate, isPending, isError } = useUpdateTodo()

  return {
    todoId,
    todo,
    isLoading,
    error,
    isPending,
    isError,
    onSubmit: (title: string, completed: boolean) => {
      mutate(
        { id: todoId, input: { title, completed } },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.list() })
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.find(todoId) })
            navigate(`/${todoId}`)
          },
        }
      )
    },
  }
}

// フォーム用のhook（データ取得後に使う）
export const useUpdateForm = (initialTitle: string, initialCompleted: boolean) => {
  const [title, setTitle] = useState(initialTitle)
  const [completed, setCompleted] = useState(initialCompleted)

  return {
    title,
    setTitle,
    completed,
    setCompleted,
  }
}
