/*
 * MV一覧。ここに1件足すと、サイトに並ぶ（上にあるものほど新しい扱い）。
 *
 * 再生するものは、次のどれか1つを書く。全部空なら「動画準備中」と表示される。
 *   video:   "videos/tiandi-mv.mp4"        動画ファイル（https:// のURLでもよい）
 *   youtube: "xxxxxxxxxxx"                 YouTubeの動画ID（11文字）
 *   page:    "works/xxx/index.html"        ブラウザで動くHTML作品
 *
 * 縦長の動画は tall: true と poster（縦長の静止画）を書くと、再生画面が最初から縦長になる。
 * artist はアーティスト名（省略可）。
 * lang は曲名の言語（"zh-Hans" など。漢字の字形を合わせるため。日本語なら省略）。
 *
 * sections は曲の構成 [開始秒, 名前]。書くとカードに帯が出て、再生画面で頭出しできる（省略可）。
 */
window.MVS = [
  {
    id: "tiandi-mv",
    title: "天地任我走", lang: "zh-Hans",
    lead: "かばんひとつで、天地を気ままに歩いていく。",
    description: "雨の街、鉄橋を渡る汽車、赤い灯籠の夜。若い日から白髪になるまで、自由を求めて歩く旅のアニメMV。",
    tags: ["アニメMV", "中国語", "人生"],
    keywords: "天地は我が歩くまま てんち 旅 自由 汽車 tiandi ren wo zou",
    cover: "covers/tiandi-mv.jpg", poster: "posters/tiandi-mv.jpg", tall: true,
    artist: "Sai",
    duration: 197.2,
    video: "videos/tiandi-mv.mp4", youtube: "", page: ""
  },
  {
    id: "dangnian-mv",
    title: "当年我也闯天下", lang: "zh-Hans",
    lead: "あのころは、自分も世に打って出た。",
    description: "十八歳の駅から、ネオンの街、月の夜へ。急須の湯気の向こうに半生をふり返るアニメMV。",
    tags: ["アニメMV", "中国語", "人生"],
    keywords: "當年我也闖天下 当年 若いころ 夢 駅 お茶 急須 dangnian wo ye chuang tianxia",
    cover: "covers/dangnian-mv.jpg", poster: "posters/dangnian-mv.jpg", tall: true,
    artist: "Sai",
    duration: 245.2,
    video: "videos/dangnian-mv.mp4", youtube: "", page: ""
  },
  {
    id: "wo-yiwei-mv",
    title: "我以为你也喜欢我", lang: "zh-Hans",
    lead: "君も僕を好きだと思っていた。",
    description: "校庭、昼ごはん、渡した手紙。制服のころの片思いをたどるアニメMV。",
    tags: ["アニメMV", "中国語", "恋", "青春"],
    keywords: "我以為你也喜歡我 片思い 学校 桜 告白 初恋 wo yiwei ni ye xihuan wo",
    cover: "covers/wo-yiwei-mv.jpg", poster: "posters/wo-yiwei-mv.jpg", tall: true,
    artist: "Sai",
    duration: 346.8,
    video: "videos/wo-yiwei-mv.mp4", youtube: "", page: ""
  },
  {
    id: "wo-yiwei-lyric",
    title: "我以为你也喜欢我（歌詞版）", lang: "zh-Hans",
    lead: "君も僕を好きだと思っていた。歌詞を見ながら聴く版。",
    description: "アニメMVと同じ題の曲を、流れる歌詞といっしょに。",
    tags: ["歌詞つき", "中国語", "恋", "青春"],
    keywords: "我以為你也喜歡我 片思い 学校 告白 初恋 リリック wo yiwei ni ye xihuan wo",
    cover: "covers/wo-yiwei-lyric.jpg", poster: "posters/wo-yiwei-lyric.jpg", tall: true,
    artist: "Sai",
    duration: 346.8,
    video: "videos/wo-yiwei-lyric.mp4", youtube: "", page: ""
  },
  {
    id: "zhi-ziji",
    title: "致一事无成的自己", lang: "zh-Hans",
    lead: "何も成しとげていない自分へ、一杯。",
    description: "二十歳の夢と、四十歳の帰り道。平凡な自分に杯をささげ、まだ終わっていないと歌う。",
    tags: ["歌詞つき", "中国語", "人生"],
    keywords: "致一事無成的自己 四十歳 乾杯 酒 zhi yishi wucheng de ziji",
    cover: "covers/zhi-ziji.jpg", poster: "posters/zhi-ziji.jpg", tall: true,
    artist: "Sai",
    duration: 422.4,
    video: "videos/zhi-ziji.mp4", youtube: "", page: ""
  },
  {
    id: "beijing-meng",
    title: "北京，还没实现的梦", lang: "zh-Hans",
    lead: "スーツケースひとつで北京へ。まだかなわない夢の歌。",
    description: "満員の通勤、狭い部屋、母への電話。故郷を離れて働く日々と、また来る新しい朝。",
    tags: ["歌詞つき", "中国語", "人生"],
    keywords: "北京還沒實現的夢 ペキン ぺきん 上京 母 故郷 beijing",
    cover: "covers/beijing-meng.jpg", poster: "posters/beijing-meng.jpg", tall: true,
    artist: "Sai",
    duration: 374.8,
    video: "videos/beijing-meng.mp4", youtube: "", page: ""
  },
  {
    id: "choose-you-again",
    title: "I'd Choose You Again", lang: "en",
    lead: "何度生まれ変わっても、またあなたを選ぶ。",
    description: "出会った日、初めてのけんか、二杯のお茶。年を重ねても続く愛を歌う英語のラブソング。",
    tags: ["歌詞つき", "英語", "恋"],
    keywords: "アイド チューズ ユー アゲイン ラブソング love song",
    cover: "covers/choose-you-again.jpg", poster: "posters/choose-you-again.jpg", tall: true,
    artist: "Sai",
    duration: 409.6,
    video: "videos/choose-you-again.mp4", youtube: "", page: ""
  },
  {
    id: "hashire",
    title: "走れ あの日の僕よ",
    lead: "伝えたいことは、今日伝えよう。",
    description: "好きな人へのまっすぐな想いを歌う、43秒のショート版。",
    tags: ["歌詞つき", "日本語", "恋", "青春"],
    keywords: "はしれ 好きだ 君が好きだ 告白 教室 帰り道 ショート",
    cover: "covers/hashire.jpg", poster: "posters/hashire.jpg", tall: true,
    artist: "Sai",
    duration: 43,
    video: "videos/hashire.mp4", youtube: "", page: ""
  }
];
