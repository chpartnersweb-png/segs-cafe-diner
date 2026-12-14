# Segs Cafe&Diner

千葉県成田市並木町のSegs Cafe&Dinerの店舗サイト。Astro・CSS・GSAP・Lenisで構成しています。

## 開発

AGENTS.mdの指定に従い、開発サーバーはバックグラウンドで起動します。

```powershell
npm run dev -- --background
```

サーバーの管理：

```powershell
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

ビルドとプレビュー：

```powershell
npm run build
npm run preview
```

## 編集するファイル

| 内容 | ファイル |
| --- | --- |
| 店名・住所・電話・営業時間・SNS・メニュー名・サービス・既存HPへのURL | `src/data/site.ts` |
| ページ全体の組み合わせ | `src/pages/index.astro` |
| 各セクションの文章・レイアウト・専用CSS | `src/components/*.astro` |
| 色・フォント・共通ボタン・余白 | `src/styles/global.css` |
| スクロール・表示アニメーション・メニュー操作 | `src/scripts/site.ts` |
| title・description・構造化データ・OGP | `src/layouts/SiteLayout.astro` |
| 制作計画 | `docs/website-plan.md` |
| 実装内容と確認時のメモ | `docs/implementation-notes.md` |
| 既存HPへの導線・装飾素材・デザイン修正の内容 | `docs/design-revision.md` |
| 看板・プレート・トレーラー線画・紙の質感 | `src/assets/decor/` |

## 公開前の設定

公開ドメインが決まったら、`astro.config.mjs` の `defineConfig` に正式な `site` を指定してください。設定するとcanonical・OGPのURLとバーガー画像を出力します。仮のドメインやlocalhostをメタ情報へ固定しない構成です。

```js
export default defineConfig({
  site: 'https://正式な公開ドメイン',
});
```

価格・商品説明・セット条件・駐車場・BBQや貸切の詳細は、店舗確認後に追加してください。支払い方法は依頼文の「現金のみ」を採用しています。

実装後の表示確認・ビルド・動作確認は、ユーザーの指定により実施していません。
