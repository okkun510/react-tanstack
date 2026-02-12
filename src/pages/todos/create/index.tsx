import { Link } from 'react-router-dom'
import { useCreatePage } from './index.hooks'

export const TodoCreatePage = () => {
  const { title, setTitle, handleSubmit, isPending, isError } = useCreatePage()

  return (
    <div className="card">
      <h2>Todo作成</h2>
      <p style={{ fontSize: '0.9em', color: '#888' }}>
        ※ APIに送信しますが実際には保存されません
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="やることを入力"
        />
        <button type="submit" disabled={isPending}>
          {isPending ? '作成中...' : '作成'}
        </button>
      </form>

      {isError && <p style={{ color: 'red' }}>エラーが発生しました</p>}

      <p style={{ marginTop: '1rem' }}>
        <Link to="/">← 一覧に戻る</Link>
      </p>
    </div>
  )
}
