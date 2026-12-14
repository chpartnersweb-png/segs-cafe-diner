# SEO設定

設定日：2026年12月14日

## 正式URL

https://segs-cafe-diner.pages.dev/

`astro.config.mjs` の `site` に設定。出力は静的サイトとし、HTMLページの末尾スラッシュを統一している。

canonical、OGP、構造化データ、robots.txt内のサイトマップURL、サイトマップのトップURLはこの設定を参照する。クエリ文字列やフラグメントはcanonicalに含めていない。

## 実装した設定

| 項目 | 内容 |
| --- | --- |
| ページタイトル | Segs Cafe&Diner（セグズ）｜成田市のハンバーガー |
| description | 所在地、店名、ハンバーガーの特徴、テイクアウト、テラス席・個室、BBQ・貸切、月曜定休を自然な文章で紹介 |
| canonical | 正式URLの絶対URLを出力 |
| robotsメタタグ | トップは `index, follow, max-image-preview:large` |
| OGP | タイトル、説明、正式URL、サイト名、日本語ロケール、JPEG画像、画像サイズ、画像説明 |
| X共有タグ | `summary_large_image` とタイトル・説明・画像・画像説明 |
| 共有画像 | `/ogp.jpg`、1200×630。支給のバーガー写真とロゴを使用 |
| 構造化データ | Restaurant、WebSite、WebPage、ImageObjectをIDで関連付け |
| robots.txt | 全体のクロールを許可し、サイトマップの絶対URLを記載 |
| sitemap.xml | 自サイトのトップページのみを登録 |
| 404ページ | 専用の `404.html` を生成するページを追加。`noindex, follow` を設定 |
| 本文 | Aboutに所在地・店名・日本語の読みを含む店舗紹介を追加 |
| 所有権確認 | 任意の `PUBLIC_GOOGLE_SITE_VERIFICATION` からGoogleの確認メタタグを出力 |

「メニューを見る」などのページ内アンカーは独立したページではないため、サイトマップには登録していない。既存HPのフード・ドリンクページも別サイトのため、このサイトマップには含めていない。更新日時の根拠がない `lastmod` は出力していない。

## 構造化データの内容

- Restaurantの店名・日本語名・住所・電話番号。
- 火曜から日曜のランチ・ディナーの営業時間。月曜は定休日として営業日の一覧から除外。
- ハンバーガー・アメリカ料理、現金支払い、日本円。
- 料理写真、店舗外観写真、ロゴの絶対URL。
- 支給のGoogleマップURL、既存HPのフード・ドリンクURL、Instagram・既存HPの参照。Googleの案内する `menu` にフードURL、Schema.orgの `hasMenu` にフードとドリンクのURLを設定。
- 店舗とWebSite、WebPageの関係。

代表者名、未確認の価格帯、座標、口コミ件数・評価点、予約システム、人気順位は追加していない。Googleマップの座標は推測していない。

## 主な編集箇所

| 内容 | ファイル |
| --- | --- |
| 正式URL | `astro.config.mjs` |
| タイトル、説明、構造化データ | `src/lib/seo.ts` |
| 店舗情報、メニュー・SNS・地図URL | `src/data/site.ts` |
| head内のタグ・画像URL | `src/layouts/SiteLayout.astro` |
| robots.txt | `src/pages/robots.txt.ts` |
| sitemap.xml | `src/pages/sitemap.xml.ts` |
| 404ページ | `src/pages/404.astro` |
| 共有画像 | `public/ogp.jpg` |

独自ドメインへ変更する場合は `site` を変更し、再ビルド・再デプロイする。共有画像の右下に公開ドメインを入れているため、画像も合わせて更新する。

## 公開後の手順

今回の変更はローカルのソースへ反映したもので、Cloudflareへの再デプロイと公開反映の確認は行っていない。

ユーザーの確認時には、以下を確認する。

1. ビルドが完了し、`dist/robots.txt`、`dist/sitemap.xml`、`dist/404.html`、`dist/ogp.jpg` が出力されること。
2. 再デプロイ後、トップのcanonicalが `https://segs-cafe-diner.pages.dev/` になっていること。
3. `/robots.txt` と `/sitemap.xml` がそれぞれテキスト・XMLとして公開されること。
4. `/ogp.jpg` が画像として公開され、OGPの画像URLも同じ正式ドメインになっていること。
5. 存在しないURLが404を返し、トップページへ置き換わらないこと。
6. GoogleのリッチリザルトテストでRestaurantのデータを確認すること。
7. Google Search ConsoleでURLプレフィックス `https://segs-cafe-diner.pages.dev/` の所有権を確認し、サイトマップを送信すること。
8. トップページのURL検査で、インデックス登録の状況を確認すること。

### Search ConsoleのHTMLタグを利用する場合

Search Consoleから提示される `<meta name="google-site-verification" content="...">` の **contentの値だけ** を、Cloudflare Pagesの本番用環境変数 `PUBLIC_GOOGLE_SITE_VERIFICATION` に設定して再ビルドする。タグ全体は値として入れない。

確認用の値は未提供のため、現時点では確認メタタグを出力しない。Search Consoleへのログイン・登録・サイトマップ送信は行っていない。

サイトマップ送信先：`https://segs-cafe-diner.pages.dev/sitemap.xml`

## 調査・確認の範囲

変更前の公開ページはブラウザーで読み取り、canonical、og:url、og:imageが未出力であることと、Restaurant構造化データが存在することを確認した。

ユーザーの「実装後の確認はこちらで行います」という指定に従い、変更後のビルド・型チェック・ブラウザー表示・実機動作・Lighthouse・リッチリザルトテスト・再デプロイ・公開後のURL確認は実施していない。

検索結果への反映や検索順位、構造化データの表示は検索エンジン側の判断とクロール状況による。既存HPはメニュー情報の参照先として維持し、新しいサイトのcanonicalは新しいサイト自身へ向けている。

## 参照資料

- [Astroのsite設定](https://docs.astro.build/en/reference/configuration-reference/#site)
- [Astroの静的エンドポイント](https://docs.astro.build/en/guides/endpoints/)
- [GoogleのLocalBusiness構造化データ](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Cloudflare Pagesの404動作](https://developers.cloudflare.com/pages/configuration/serving-pages/)
