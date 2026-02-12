import { Link } from 'react-router-dom'
import { useDetailPage } from './index.hooks'

export const TodoDetailPage = () => {
  const { todoId, todo, isLoading, error } = useDetailPage()

  if (isLoading) return <div>読み込み中...</div>
  if (error) return <div>エラー: {error.message}</div>
  if (!todo) return <div>Todoが見つかりません</div>

  return (
    <div className="card">
      <h2>Todo詳細</h2>

      <div style={{ textAlign: 'left', marginTop: '1rem' }}>
        <p><strong>ID:</strong> {todo.id}</p>
        <p><strong>タイトル:</strong> {todo.title}</p>
        <p><strong>状態:</strong> {todo.completed ? '✅ 完了' : '⬜ 未完了'}</p>
        <p><strong>ユーザーID:</strong> {todo.userId}</p>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <Link to={`/${todoId}/update`}>
          <button>編集</button>
        </Link>
      </div>

      <p style={{ marginTop: '1rem' }}>
        <Link to="/">← 一覧に戻る</Link>
      </p>
    </div>
  )
}
