/*
 * MV一覧。ここに1件足すと、サイトに並ぶ（上にあるものほど新しい扱い）。
 *
 * 再生するものは、次のどれか1つを書く。全部空なら「動画準備中」と表示される。
 *   video:   "videos/hawaii-mv.mp4"        動画ファイル（https:// のURLでもよい）
 *   youtube: "xxxxxxxxxxx"                 YouTubeの動画ID（11文字）
 *   page:    "works/xxx/index.html"        ブラウザで動くHTML作品
 *
 * sections は曲の構成 [開始秒, 名前]。書くとカードに帯が出て、再生画面で頭出しできる（省略可）。
 */
window.MVS = [
  {
    id: "hawaii-mv",
    title: "Hawaii MV",
    lead: "週末にハワイへ行って、月曜に戻ってくるまで。",
    description: "疲れたオフィスから波の夢へ。空港、ワイキキ、海、夕焼け、花火。気持ちの上がり下がりを曲の盛り上がりに重ねた、39カットのMV。",
    tags: ["ドライブ", "夏", "ゆったり"],
    keywords: "ハワイ はわい 海 うみ アロハ ワイキキ 旅行 花火 夕焼け",
    cover: "covers/hawaii-mv.svg",
    duration: 225.6, bpm: 92.6, date: "2026-10",
    video: "", youtube: "", page: "",
    sections: [[0, "夢と日常"], [17, "出発"], [24.8, "到着"], [45.6, "海へ"], [72.8, "冒険"], [100, "夕焼け"], [127.2, "夜"], [176.5, "花火"], [194.6, "月曜、また週末に"]]
  },
  {
    id: "k-street-dance",
    title: "K-STREET DANCE",
    lead: "夜の街で、ビートに合わせて踊る。",
    description: "曲の音を読み取って、ダンサーと光が反応するダンス映像。曲はくり返し再生。",
    tags: ["ダンス", "夜", "アップテンポ"],
    keywords: "ケーストリート けーすとりーと ストリート K-POP 踊り ビート",
    cover: "covers/k-street-dance.svg",
    date: "2026-10",
    video: "", youtube: "", page: ""
  }
];
