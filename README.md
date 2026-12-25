# MV JUKEBOX

作ったミュージックビデオをまとめて見るサイトです。[Mini Game Arcade](https://github.com/cuichunxue/Mini_game) と同じく、一覧ファイルに1件足すと作品が並びます。

| ファイル | 役割 |
|---|---|
| `mvs.js` | MVの一覧。**登録はここだけ直せばよい** |
| `covers/` | 一覧の画像（16:9。svg / webp / jpg） |
| `posters/` | 縦長動画の再生前の画像（9:16） |
| `videos/` | 動画ファイル（MP4、H.264 / AAC） |
| `index.html` / `style.css` / `app.js` | サイト本体 |

## MVを登録する（全員に見える）

1. 動画を `videos/<id>.mp4` に置く。長い動画は YouTube に上げるほうが軽い
   （GitHub の上限は1ファイル100MB、ブラウザからのアップロードは25MB）
2. `mvs.js` の該当の作品に `video: "videos/<id>.mp4"` か `youtube: "動画ID"` を書く
3. 縦長の動画には `tall: true` と `poster` も書く
4. `index.html` の `?v=` の数字を1つ上げる（古い一覧が端末に残らないように）

`video` / `youtube` / `page` がすべて空の作品は「動画準備中」と表示されます。

## 自分の端末だけに追加する

ページ下の「MVを追加」、または準備中の作品の「動画を選ぶ」。ブラウザの中（IndexedDB）に保存され、どこにも送信されません。

## 手元で動かす

```sh
python3 -m http.server 8000
```

## 利用条件

© 2026 cuichunxue. All rights reserved. 楽曲・映像・画像・プログラムの無断転載、再配布、改変、商用利用、AI学習への利用を禁じます。くわしくは [LICENSE.txt](LICENSE.txt)。
