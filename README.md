# TODO アプリケーション

React + TypeScript + Tailwind CSS で構築された、フル機能のTODOアプリケーションです。

## 機能

- ✅ TODO の追加・編集・削除
- ✅ 完了チェック機能
- ✅ 優先度設定（High / Medium / Low）
- ✅ カテゴリ分類
- ✅ 期限設定と期限切れ表示
- ✅ フィルタリング（優先度・カテゴリ・ステータス別）
- ✅ LocalStorage による永続化

## 技術スタック

- **フロントエンド**: React 18 + TypeScript
- **ビルドツール**: Vite
- **スタイリング**: Tailwind CSS
- **状態管理**: React Context API
- **データ保存**: LocalStorage

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動（localhost:5173）
npm run dev

# 本番ビルド
npm run build

# ビルドプレビュー
npm run preview
```

## プロジェクト構成

```
src/
├── components/       # React コンポーネント
│   ├── Layout/      # レイアウトコンポーネント
│   ├── TodoForm/    # フォームコンポーネント
│   ├── TodoList/    # リスト表示コンポーネント
│   ├── Filters/     # フィルターコンポーネント
│   └── UI/          # 再利用可能な UI コンポーネント
├── context/         # Context API による状態管理
├── hooks/           # カスタムフック
├── types/           # TypeScript 型定義
└── utils/           # ユーティリティ関数
```

## ライセンス

MIT
