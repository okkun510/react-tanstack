import { Link } from 'react-router-dom'
import { useUpdatePage, useUpdateForm } from './index.hooks'

export const TodoUpdatePage = () => {
  const { todoId, todo, isLoading, error, isPending, isError, onSubmit } = useUpdatePage()

  if (isLoading) return <div>読み込み中...</div>
  if (error) return <div>エラー: {error.message}</div>
  if (!todo) return <div>Todoが見つかりません</div>

  return (
    <TodoUpdateForm
      key={todo.id}
      initialTitle={todo.title}
      initialCompleted={todo.completed}
      onSubmit={onSubmit}
      isPending={isPending}
      isError={isError}
      backLink={`/${todoId}`}
    />
  )
}

interface TodoUpdateFormProps {
  initialTitle: string
  initialCompleted: boolean
  onSubmit: (title: string, completed: boolean) => void
  isPending: boolean
  isError: boolean
  backLink: string
}

const TodoUpdateForm = ({
  initialTitle,
  initialCompleted,
  onSubmit,
  isPending,
  isError,
  backLink,
}: TodoUpdateFormProps) => {
  const { title, setTitle, completed, setCompleted } = useUpdateForm(initialTitle, initialCompleted)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit(title, completed)
  }

  return (
    <div className="card">
      <h2>Todo編集</h2>
      <p style={{ fontSize: '0.9em', color: '#888' }}>
        ※ APIに送信しますが実際には保存されません
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="やることを入力"
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
            />
            {' '}完了
          </label>
        </div>

        <button type="submit" disabled={isPending}>
          {isPending ? '更新中...' : '更新'}
        </button>
      </form>

      {isError && <p style={{ color: 'red' }}>エラーが発生しました</p>}

      <p style={{ marginTop: '1rem' }}>
        <Link to={backLink}>← 詳細に戻る</Link>
      </p>
    </div>
  )
}
