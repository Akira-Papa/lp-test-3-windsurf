# Baib Coding School LP

AI開発コーディングスクールの公式ランディングページ

## 概要

Baib Coding Schoolは、CursorやClaudeを活用した実践的AI開発コースを提供するコーディングスクールです。現役エンジニアによる直接指導で、開発速度10倍を実現します。

## 技術スタック

- **フレームワーク**: React 18 + TypeScript
- **ビルドツール**: Vite
- **スタイリング**: Tailwind CSS
- **アニメーション**: Framer Motion
- **アイコン**: Lucide React
- **UIコンポーネント**: カスタムコンポーネント

## 開始方法

### インストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

### ビルド

```bash
npm run build
```

### プレビュー

```bash
npm run preview
```

## プロジェクト構成

```
lp1/
├── public/                 # 静的ファイル
├── src/
│   ├── components/         # Reactコンポーネント
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Section.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProblemSection.tsx
│   │   ├── SolutionSection.tsx
│   │   ├── CurriculumSection.tsx
│   │   ├── InstructorSection.tsx
│   │   ├── PricingSection.tsx
│   │   ├── FAQSection.tsx
│   │   └── CTAFinalSection.tsx
│   ├── styles/            # スタイルファイル
│   │   └── globals.css
│   ├── App.tsx            # メインアプリケーション
│   └── main.tsx           # エントリーポイント
├── index.html             # HTMLテンプレート
├── package.json           # 依存関係
├── tsconfig.json          # TypeScript設定
├── tailwind.config.js     # Tailwind CSS設定
├── vite.config.ts         # Vite設定
└── README.md             # プロジェクトドキュメント
```

## 主な機能

### 🎯 ターゲット層
- AI開発を学びたい初心者〜中級者
- 最新の開発手法を身につけたい方

### ✨ 訴求ポイント
- **CursorやClaude活用**: AIツールを最大限に活用した実践的カリキュラム
- **現役エンジニア指導**: 実務経験豊富なプロフェッショナルによる直接指導
- **開発速度10倍**: AIを味方につけた効率的な開発手法

### 📱 レスポンシブ対応
- モバイルファースト設計
- タブレット・デスクトップ最適化
- スムーズなアニメーション

### 🎨 デザイン特徴
- モダンでクリーンなUI
- ブランドカラーを活かした統一感
- 直感的なユーザー体験

## セクション構成

1. **ヒーローセクション**: 主要な訴求ポイントとCTA
2. **問題提起**: ターゲット層の悩みに共感
3. **解決策**: Baib Coding Schoolの特徴
4. **カリキュラム**: 詳細な学習内容
5. **講師紹介**: 現役エンジニア陣の紹介
6. **料金プラン**: 3つのプラン选项
7. **FAQ**: よくある質問と回答
8. **最終CTA**: 行動喚起と予約フロー

## デプロイ

このプロジェクトはViteでビルドされており、以下のプラットフォームに簡単にデプロイできます：

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## カスタマイズ

### カラー変更
`tailwind.config.js`でブランドカラーを変更できます：

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // カスタムカラーを定義
      }
    }
  }
}
```

### コンテンツ更新
各コンポーネントファイルでテキストコンテンツを編集できます。

### 画像追加
`public/`ディレクトリに画像を配置し、コンポーネントから参照します。

## ライセンス

© 2024 Baib Coding School. All rights reserved.
