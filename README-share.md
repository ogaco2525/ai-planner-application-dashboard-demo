# AIプランナー案件化ダッシュボード 共有用メモ

## まず見せるだけなら

`index.html` をそのまま公開すればOKです。
Apps Script URLを入れていない状態では、サンプルデータで表示されます。

一番かんたんな公開方法:

1. Netlify Dropを開く
2. このフォルダごとドラッグ&ドロップ
3. 発行されたURLを共有する

## スプレッドシートとつなぐ場合

1. 対象の進捗シートを開く
2. `拡張機能 > Apps Script` を開く
3. `apps-script-dashboard-api.gs` の中身を貼る
4. Webアプリとしてデプロイする
5. 発行された `/exec` のURLを `index.html` の `APPS_SCRIPT_URL` に入れる

```js
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/xxxx/exec";
```

## 生徒さんに構築してもらう場合

生徒さん側の作業はこの流れです。

1. 進捗シートにApps Scriptを貼る
2. WebアプリURLを発行する
3. HTMLの `APPS_SCRIPT_URL` に貼る
4. HTMLを開いて、応募管理タブの内容が反映されるか確認する

画面上にはApps Script URL入力欄を出していません。
設定はコード内だけで行う前提です。

## 注意

Apps Scriptの実行権限は、デプロイしたGoogleアカウントに紐づきます。
本番で使う場合は、見せたい進捗シートだけを読める形にしてください。
