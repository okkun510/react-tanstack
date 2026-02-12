// Entity
export interface Todo {
  id: number
  title: string
  completed: boolean
  userId: number
}

// Input types
export interface CreateTodoInput {
  title: string
  completed?: boolean
  userId?: number
}

export interface UpdateTodoInput {
  title?: string
  completed?: boolean
}
