# React + TanStack Query サンプルプロジェクト

疎結合と再現性を重視したアーキテクチャのサンプル実装。

## ディレクトリ構造

```
src/
├── api/           # API層（framework-agnostic）
│   ├── client/    # fetch ラッパー
│   └── todos/     # Todo API（list, find, create, update）
│
├── queries/       # TanStack Query層
│   └── todos/
│       ├── index.ts      # QUERY_KEYS
│       ├── list/         # useTodos
│       ├── find/         # useTodo
│       ├── create/       # useCreateTodo
│       └── update/       # useUpdateTodo
│
├── domain/        # 型定義（framework-agnostic）
│   └── todos/     # Todo, CreateTodoInput, UpdateTodoInput
│
├── components/    # UIコンポーネント（Atomic Design）
│   ├── atoms/         # 最小単位（Button, Input, Label など）
│   ├── molecules/     # atoms の組み合わせ（FormField, SearchBox など）
│   ├── organisms/     # 機能を持つ塊（Header, TodoList など）
│   └── templates/     # ページレイアウト
│
└── pages/         # ページ（React専用）
    └── todos/
        ├── list/      # 一覧ページ
        ├── detail/    # 詳細ページ
        ├── create/    # 作成ページ
        └── update/    # 更新ページ
```

## 設計思想

### 1. 層ごとの責務分離

| 層 | 責務 | 依存 |
|---|---|---|
| `api/` | HTTP通信のみ | なし（pure fetch） |
| `queries/` | TanStack Query ラッパー | api/ |
| `domain/` | 型定義 | なし |
| `components/` | 再利用可能なUIパーツ | なし（props のみ） |
| `pages/` | ページ固有のロジック + 組み立て | queries/, domain/, components/ |

### 2. 疎結合の原則

- **api層**: React を知らない。fetch だけ。
- **queries層**: API 呼び出しをラップするだけ。成功後の処理は知らない。
- **pages層**: 成功後に何をするか（キャッシュ破棄、画面遷移など）を決める。

```ts
// queries層: mutate を返すだけ
export const useCreateTodo = () => {
  return useMutation({
    mutationFn: createTodo,
  })
}

// pages層: 成功後の処理を決める
mutate(
  { title },
  {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.list() })
      navigate('/')
    },
  }
)
```

### 3. QUERY_KEYS の一元管理

```ts
// queries/todos/index.ts
export const QUERY_KEYS = {
  list: () => ['todos'] as const,
  find: (id: number) => ['todos', id] as const,
}
```

- キャッシュキーの一貫性を保証
- タイポ防止
- キャッシュ破棄時に参照

### 4. ページの構成

各ページは `index.tsx`（UI）と `index.hooks.tsx`（ロジック）に分離。

```
pages/todos/create/
├── index.tsx        # JSX のみ
└── index.hooks.tsx  # ロジック（state, mutation, navigation）
```

### 5. フレームワーク非依存

- `api/` と `domain/` は完全にフレームワーク非依存
- `queries/` は TanStack Query を使用（React/Vue 共通）
- Vue に載せ替える場合、`pages/` だけ書き直せばよい

## 使用技術

- React 19
- TanStack Query v5
- React Router DOM v7
- TypeScript 5.9
- Vite 7

## セットアップ

```bash
npm install
npm run dev
```

## スクリプト

| コマンド | 説明 |
|---------|------|
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | TypeScript チェック + 本番ビルド |
| `npm run lint` | ESLint 実行 |
| `npm run preview` | ビルド結果のプレビュー |

## API

[JSONPlaceholder](https://jsonplaceholder.typicode.com/) を使用（モック API）。
実際のデータ永続化は行われない。