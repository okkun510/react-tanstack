import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TodoListPage } from '@/pages/todos/list'
import { TodoCreatePage } from '@/pages/todos/create'
import { TodoDetailPage } from '@/pages/todos/detail'
import { TodoUpdatePage } from '@/pages/todos/update'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1>TanStack Query 練習</h1>
        <Routes>
          <Route path="/" element={<TodoListPage />} />
          <Route path="/create" element={<TodoCreatePage />} />
          <Route path="/:id" element={<TodoDetailPage />} />
          <Route path="/:id/update" element={<TodoUpdatePage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
