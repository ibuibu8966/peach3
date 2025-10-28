# 合同会社ピーチ コーポレートサイト

合同会社ピーチの公式ウェブサイトです。

## 技術スタック

- **フレームワーク**: Next.js 16 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **デプロイ**: Vercel

## 機能

- トップページ
- 会社概要
- 事業内容（物販、オンラインサロン、BUPPAN MOBILE）
- お知らせ・ブログ機能
- お問い合わせフォーム
- プライバシーポリシー
- 特定商取引法に基づく表記
- SEO対策（sitemap.xml、robots.txt）

## セットアップ

### 必要な環境

- Node.js 18.17以降

### インストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

### ビルド

```bash
npm run build
```

### 本番環境で起動

```bash
npm run start
```

## ディレクトリ構成

```
.
├── app/                    # Next.js App Router
│   ├── about/             # 会社概要ページ
│   ├── api/               # API Routes
│   ├── contact/           # お問い合わせページ
│   ├── legal/             # 特定商取引法ページ
│   ├── news/              # お知らせページ
│   ├── privacy/           # プライバシーポリシーページ
│   ├── services/          # 事業内容ページ
│   ├── layout.tsx         # ルートレイアウト
│   ├── page.tsx           # トップページ
│   ├── globals.css        # グローバルスタイル
│   ├── sitemap.ts         # サイトマップ生成
│   └── robots.ts          # robots.txt生成
├── components/            # Reactコンポーネント
│   ├── ContactForm.tsx    # お問い合わせフォーム
│   ├── Footer.tsx         # フッター
│   └── Header.tsx         # ヘッダー
├── lib/                   # ユーティリティ・データ
│   └── news.ts           # お知らせデータ管理
├── public/               # 静的ファイル
├── next.config.ts        # Next.js設定
├── tailwind.config.ts    # Tailwind CSS設定
├── tsconfig.json         # TypeScript設定
└── package.json          # 依存関係
```

## カラーテーマ

黄色ベースの優しいデザイン：

- プライマリカラー: `#FBBF24` (peach-400)
- アクセントカラー: `#F97316` (peach-500)
- 背景: ホワイト、クリーム系

## お問い合わせフォームについて

現在、お問い合わせフォームは受信のみの実装です。
本番環境では、以下のいずれかのメール送信サービスを設定してください：

- Resend
- SendGrid
- Nodemailer (SMTPサーバー経由)

## デプロイ

### Vercelへのデプロイ

1. GitHubリポジトリにプッシュ
2. Vercelダッシュボードで「New Project」
3. GitHubリポジトリを選択
4. デプロイ

環境変数（必要に応じて）：
- `RESEND_API_KEY`: メール送信用APIキー（Resend使用時）

## ライセンス

© 2023 合同会社ピーチ All rights reserved.
