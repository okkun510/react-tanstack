import { Link } from 'react-router-dom'
import { useListPage } from './index.hooks'

export const TodoListPage = () => {
  const { todos, isLoading, error } = useListPage()

  if (isLoading) return <div>読み込み中...</div>
  if (error) return <div>エラー: {error.message}</div>

  return (
    <div className="card">
      <h2>Todoリスト</h2>
      <p style={{ fontSize: '0.9em', color: '#888' }}>
        ※ テスト用APIから取得したサンプルデータです
      </p>

      <Link to="/create">
        <button>新規作成</button>
      </Link>

      <ul style={{ textAlign: 'left', marginTop: '1rem' }}>
        {todos?.map((todo) => (
          <li key={todo.id} style={{ marginBottom: '0.5rem' }}>
            {todo.completed ? '✅' : '⬜'}{' '}
            <Link to={`/${todo.id}`}>{todo.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
