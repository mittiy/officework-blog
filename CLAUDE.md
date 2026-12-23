# オフィスワーク転職ナビ (officework-blog)

コールセンター・カスタマーサポート / SNS運用代行 / オンライン秘書(リモートワーク)を扱う転職支援情報ブログ。
tensyoku-blog(genba-tensyoku.com)と同じ構成だが、記事管理はローカルMarkdownではなく **microCMS**。

## 技術構成

- Next.js 16 (App Router) + Tailwind CSS 4 + TypeScript
- `output: "export"` による静的エクスポート(`out/`)
- Cloudflare Workers + 静的アセット配信(wrangler.jsonc / worker.js)。GitHub連携でmainへのpushで自動デプロイ
- 記事はmicroCMSの `blogs` エンドポイントからビルド時に全件取得して静的化(src/lib/posts.ts)

## microCMS

- 環境変数: `MICROCMS_SERVICE_DOMAIN` / `MICROCMS_API_KEY`(ローカルは `.env.local`、CloudflareはビルドのVariables)
- **未設定の場合はサンプル記事(src/lib/sample-posts.ts)が表示される**。本番ビルドでは必ず設定すること
- APIスキーマ(エンドポイント `blogs`、リスト形式):
  - `title` テキストフィールド(必須)
  - `excerpt` テキストエリア
  - `content` リッチエディタ
  - `category` セレクトフィールド(単一選択・必須): `callcenter` / `sns` / `secretary`
  - `tags` セレクトフィールド(複数選択)またはテキスト(カンマ区切りでも可)
  - `coverImage` 画像(任意)
- 記事URLは `/blog/<category>/<コンテンツID>`。コンテンツIDは手動でSEO向きのslugを付ける(例: `callcenter-mikeiken-guide`)
- microCMSで記事を追加・更新しても**再ビルドするまで反映されない**(静的サイトのため)。反映はCloudflareのデプロイを再実行するか、microCMSのWebhook→Cloudflare Deploy Hookを設定する

## カテゴリ

`callcenter`(🎧青)/ `sns`(📱ピンク)/ `secretary`(💻緑)。定義は src/lib/categories.ts に集約(ラベル・色・説明・アイコン)。カテゴリ追加時はこのファイルだけ更新すればHeader/Footer/トップ/カテゴリページ/sitemapに反映される。

## サムネイル

- 記事サムネは `public/thumbs/<記事ID>.jpg`(1200x675 or 800x450、JPEG)。存在すればカード・トップ一覧・記事ページ・OGPに自動反映(src/lib/thumbs.ts)。無い記事はカテゴリ絵文字にフォールバック
- サイト全体のOGPデフォルトは `public/og-default.jpg`(1200x630)
- 元画像から作る場合はsharpで `resize(1200, 675, { fit: "cover" })` + `jpeg({ quality: 80 })`
- 画像生成AIが使えないときは `node scripts/make-svg-thumb.mjs <id> <category> "<1行目>" "<2行目>" "<サブ>" "<チップ1>" "<チップ2>" "<チップ3>"` で同じデザインの代替サムネを作れる(アイコンは図形で描画。sharpはカラー絵文字を描けない)

## 関連記事

- 記事の下の「あわせて読みたい記事」は src/lib/related.ts がビルド時に自動で選ぶ(同カテゴリ・タグ・タイトルの語の重なり)。本文ですでにリンクしている記事は除き、どの記事にも最低1本は他の記事からのリンクが付く

## 週次の自動記事追加

- デスクトップアプリのスケジュールタスク `officework-blog-weekly-articles`(毎週月曜10時)が、検索される悩み記事2本(callcenter・secretary)+Instagramのニュース1本(sns)をサムネ付きで公開する(2026-12-23に配分を変更)。手順書は `~/.claude/scheduled-tasks/officework-blog-weekly-articles/SKILL.md`

## 運用

- devサーバー: `npm run dev`(port 3001。launch.jsonの `officework-blog`)
- ビルド確認: `npm run build` → `out/` が生成される
- サイトURL定義は src/lib/site.ts(独自ドメイン取得時はこことworker.jsを更新)
