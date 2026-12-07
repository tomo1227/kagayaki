# Copilot スキル

以下は [apm.yml](./apm.yml) に登録されているスキルです。使うには、Dev Container 内のリポジトリルートで `apm install` を実行してください。インストール後、VS Code の Copilot Chat で `/` を入力し、候補からスキルを選んで依頼を送信します。

## APM・Git

| コマンド | 説明 | 入力例 |
| --- | --- | --- |
| `/apm-usage` | APM の設定・復元・トラブル対応 | `/apm-usage 固定済みの依存を復元する手順を教えて` |
| `/git-commit` | 選んだ変更を実際にコミットする | `/git-commit 今回のドキュメント変更だけコミットして。push はしないで` |

## TypeScript

| コマンド | 説明 | 入力例 |
| --- | --- | --- |
| `/typescript-advanced-types` | ジェネリクスや条件型などを使った型の設計・レビュー | `/typescript-advanced-types KagayakiOptions の型をレビューして。既存の使い方を壊さず、型安全性を改善できる箇所を教えて` |
