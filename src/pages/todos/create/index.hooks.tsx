import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { useCreateTodo } from '@/queries/todos/create'
import { QUERY_KEYS } from '@/queries/todos'

export const useCreatePage = () => {
  const [title, setTitle] = useState('')
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { mutate, isPending, isError } = useCreateTodo()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    mutate(
      { title },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: QUERY_KEYS.list() })
          navigate('/')
        },
      }
    )
  }

  return {
    title,
    setTitle,
    handleSubmit,
    isPending,
    isError,
  }
}
