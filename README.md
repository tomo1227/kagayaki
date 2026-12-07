# kagayaki

[Shiki](https://shiki.style) を使用した、モダンで高速かつ設定可能なコードシンタックスハイライト用の [rehype](https://github.com/rehypejs/rehype) プラグインです。

[![npm](https://img.shields.io/npm/v/kagayaki)](https://www.npmjs.com/package/kagayaki)
[![license](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)

📖 **[使い方（ドキュメントサイト）](https://tomo1227.github.io/kagayaki/)** — インストール、クイックスタート、オプション、メタ構文などの詳細はこちら。

- **設定不要のデュアルテーマ** — `{ dark, light }` を渡すだけで、`prefers-color-scheme` や任意のクラス/ダークモードトグルに追従する CSS 変数出力を得られます。
- **親しみやすい出力** — すでに各種ツールが対応している `data-line` / `data-highlighted-line` マークアップと同じものを出力します。
- **高速** — ハイライターは `globalThis` 上でキャッシュされ、パイプライン全体で共有されます。同一のオプションでは再構築されません。
- **スタイルの重複出力なし** — コピーボタン用の `<style>` はコードブロックごとではなく、**ドキュメントごとに 1 回**だけ注入されます。
- **確実に機能するエスケープ** — `` `\{:js}` `` はリテラルテキスト `` `{:js}` `` としてレンダリングされ、文字列途中のエスケープ `` `x\{:js}` `` もプレフィックスを保持します。

## インストール

```bash
# bun
bun add kagayaki
# npm
npm install kagayaki
# pnpm
pnpm add kagayaki
```

Peer deps: `shiki ^1 || ^2 || ^3 || ^4`。`unified ^11` はオプションです — `unified().use()` を直接使う場合のみ自身で提供してください(MDX パイプラインにはすでに含まれています)。

## クイックスタート

```ts
import { rehypeKagayaki } from "kagayaki";

await unified()
  .use(rehypeKagayaki, {
    themes: { dark: "github-dark", light: "github-light" },
    copyButton: { visibility: "hover" },
  })
  .use(remarkRehype) // または HTML/hast ツリーを直接渡す
  .use(rehypeStringify);
```

## オプション

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `themes` | `string \| Record<string, string>` | — | 単一のテーマ名、または名前付きテーママップ。マップのキーが CSS 変数のサフィックスになります(`--shiki-dark`、`--shiki-light` など)。 |
| `defaultLang` | `string` | `"plaintext"` | `language-*` クラスを持たないブロックに使用される言語。 |
| `keepBackground` | `boolean` | `true` | Shiki が計算した背景色を `<pre>` に保持します。 |
| `grid` | `boolean` | `true` | 行番号に CSS グリッドレイアウトを使用します。 |
| `copyButton` | `object` | — | コピーボタンの設定。省略で無効化。 |
| `copyButton.visibility` | `"hover" \| "always"` | `"hover"` | ホバー時のみ表示、または常に表示。 |
| `copyButton.feedbackDuration` | `number` | `3000` | "Copied!" 状態が表示される時間(ms)。 |
| `copyButton.copyIcon` / `successIcon` | `string` | 内蔵 | カスタム SVG(data URI またはマークアップ)。 |
| `copyButton.copyLabel` / `copiedLabel` | `string` | `"Copy code"` / `"Copied!"` | ボタンのツールチップ / フィードバックテキスト。 |
| `transformers` | `unknown[]` | `[]` | Shiki の transformers をそのまま渡します。 |
| `bypassInlineCode` | `boolean` | `false` | インラインコードのハイライトをスキップ(エスケープは展開されます)。 |
| `onVisitLine` | `(el, line) => void` | — | レンダリングされた行ごとに呼ばれるフック。 |
| `onVisitHighlightedLine` | `(el) => void` | — | ハイライト行ごとに呼ばれるフック。 |
| `onVisitHighlightedChars` | `(el, id) => void` | — | ハイライトされた単語ごとに呼ばれるフック。 |
| `onVisitTitle` / `onVisitCaption` | `(el) => void` | — | タイトル / キャプションごとに呼ばれるフック。 |

## メタ構文

フェンスされたコードブロックの info string にオプションを指定できます:

````md
```ts:app.ts {1,3-5} caption="highlighted"
const a = 1;
const b = 2;
const c = 3;
```
````

| 構文 | 意味 |
| --- | --- |
| `{1}`、`{1,3-5}` | 行をハイライト(1始まり)。 |
| `{1-2#id}` | ハイライト範囲にアンカー id を付与(`data-highlighted-line-id`)。 |
| `/word/` | 単語の最初のマッチをハイライト。 |
| `/word/2`、`/word/1-3`、`/word/{1:3}` | n 番目 / 範囲のオカレンスをハイライト。 |
| `/word/{2}#id` | オカレンスにアンカー id を付与。 |
| `=2` / `=2-4` | `{2}` / `{2-4}` の省略記法。 |
| `ts:app.ts` | 言語名の直後に `:タイトル` を付けてタイトルを表示（スペースなし）。 |
| `title:'…'` | スペースを含むタイトルに使用可。`言語:タイトル` と併用した場合はこちらが優先。 |
| `title="…"` | **非推奨。** 互換性のため引き続き使用でき、優先順位も変わりませんが、Markdown の処理時に警告が出ます。 |
| `caption="…"` | `<figcaption>` キャプションをレンダリング。 |
| `showLineNumbers` | 行番号を表示。 |
| `showLineNumbers{5}` | 5 行目から行番号を表示。 |

### インラインコード

インラインコードスパンは、末尾に `{:lang}` を付けることで言語を指定できます:

- `` `const x = 1{:js}` `` → `const x = 1` が JavaScript としてハイライトされます。
- `` `{:string}` `` → リテラルトークンを保持したままプレーンテキストとしてハイライトします。
- `` `x\{:js}` `` → リテラルの `x{:js}` としてレンダリング(1 スパンにつき 1 回のバックスラッシュエスケープ)。
- `` `\{{:js}` `` → リテラルの `{{:js}` としてレンダリング(ダブルブレースエスケープ)。

### 出力マークアップ

```html
<figure data-rehype-pretty-code-figure>
  <figcaption data-rehype-pretty-code-title>app.ts</figcaption>
  <pre data-language="ts" data-theme="github-dark" style="--shiki-dark:#c9d1d9;--shiki-light:#24292e">
    <code data-line-numbers>
      <span data-line>…</span>
      <span data-line data-highlighted-line>…</span>
    </code>
    <button class="rehype-pretty-copy" …>…</button>
  </pre>
</figure>
```

テーマカラーは各 `<pre>` に `--shiki-<key>` CSS 変数として出力されます。スタイリングは自身で行ってください。

## 開発環境

VS Code の **Dev Containers: Rebuild Container** を実行すると、Bun の依存関係と APM CLI がインストールされます。
Copilot 用のパッケージは自動では展開されません。[apm.yml](./apm.yml) の内容を確認してから、コンテナ内のリポジトリルートで `apm install` を実行してください。

## ライセンス

MIT © [Tomoki Ota](https://github.com/tomo1227)
