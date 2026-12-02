# SHINDAN STUDIO（第8回の教材）

診断を2つに増やしました。URLに含まれるIDで、遊ぶ診断を選べるようにします。

## 起動のしかた

```bash
git clone https://github.com/mafy55/lesson-08-start.git
cd lesson-08-start
npm ci
npm run dev
```

ターミナルに表示された `Local:` のURLを、ブラウザで開きます。

## 今日編集するファイル（★の箇所だけ）

| ファイル | 書くこと |
|---|---|
| `src/App.jsx` | ★1 診断ページのパスを `/play/:id` にする |
| `src/pages/PlayPage.jsx` | ★2 URLから id を取り出す／★3 id が一致する診断を探す |
| `src/components/DiagnosisList.jsx` | ★4 診断ごとにリンクの移動先を変える |

import は書いてあります。

## 今日は編集しないファイル

| ファイル | 役割 |
|---|---|
| `src/main.jsx` | BrowserRouter で App を包む |
| `src/pages/HomePage.jsx` | 一覧ページ |
| `src/components/DiagnosisPlayer.jsx` | 第6回で作った診断の進行（診断データを props で受け取る） |
| `src/components/ResultView.jsx` | 結果の表示 |
| `src/components/DebugPanel.jsx` | 確認用の表示 |
| `src/data/diagnoses.json` | 診断データ（2件） |
| `src/lib/score.js` | 採点と結果の決定 |
