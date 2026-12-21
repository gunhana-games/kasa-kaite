// 傘かいて！ の数値とことば。ここを直すと、ゲームの手ごたえが変わる。
// 直したら index.html の「scenes.js?v=数字」を1つ増やす（スマホに古い数値が残らないように）。

const CFG = {
  volume: 0.8,          // 全体の音量
  bgmVol: 0.5,          // 曲の音量（iPhone では効かないので、ファイルの音も小さくしてある）

  /* ---- 場所（画面は 横720 × たて1200 の決まった広さ） ---- */
  groundY: 960,         // 地面の高さ
  homeX: 345,           // 人が立つ場所
  pScale: 1.7,          // 人の大きさ
  poleLen: 215,         // 最初から持っている棒の長さ

  /* ---- インク・線 ---- */
  inkMax: 100,
  inkPerPx: 0.01,       // 線1ピクセルで使うインク（100 で 1万ピクセル＝弧 約30本分。ふつうは使い切らない。重くなりすぎない為の上限）
  inkLow: 20,           // これより減ったら、えんぴつが短くなりはじめる
  minLen: 22,           // これより短い線は なかったことにする
  lineW: 10,
  step: 12,             // 線を区切る間かく
  joinR: 15,            // この近さの線どうしは くっつく
  endJoinR: 28,         // 線のはしは、少し遠くてもくっつく
  colors: ['#e8504a', '#f2a81d', '#3f8fd6', '#55b06a', '#ee7fb0', '#8a6fd1', '#f27a3a'],
  memberColors: ['#d4a017', '#a9b2c0', '#22b5a8', '#2c3e7a'],   // 月額メンバー（おやつ）のインクの色：金・銀・ターコイズ・紺

  /* ---- 傘の頑丈さ ---- */
  iter: 20,             // 形をたもつ計算の回数
  iterN: 300,           // 線の点がこれより多いと、計算の回数を減らす（スマホで重くならないように）
  stiff: [[2, 1], [4, 1], [8, 1], [14, 0.8]],   // 曲がりにくさ（何個先の点と つなぐか, 強さ）
  damp: 0.985,          // ゆれの止まりやすさ
  grav: 70,             // 線の重さ
  shape: 8,             // もとの形にもどろうとする強さ
  bendOk: 0.10,         // これより曲がると ひびが入りはじめる
  bendDmg: 320,         // 曲がりすぎた時の ひびの入る速さ
  hp: 100,              // 線の丈夫さ
  layerMax: 3,          // 重ね描きの強さの上限（何枚分まで効くか）
  layerPow: 1.0,        // 重ね描きの効き目（傷み ÷ 重なった本数）

  /* ---- 風と人 ---- */
  windPx: 600,          // 風1の速さ（ピクセル/秒）
  windF: 0.0105,        // 風が線をおす強さ
  shelter: 0.3,         // 上に別の線がある所（骨など）が受ける風の割合
  windVx: 430,          // 風1で、雨が横に流れる速さ
  tornIn: 1.0,          // 竜巻が吸いよせる強さ
  tornUp: 0.5,          // 竜巻が持ち上げる強さ
  grip: 330,            // 足のふんばり（これをこえる力で すべる）
  weight: 480,          // 人の重さ（これをこえて持ち上げられると 飛ぶ）
  tearT: 0.12,          // ふんばりきれない間、この秒ごとに 傘のはしが傷む
  tearDmg: 150,         //   その傷み（重ねがきの所は その分へる）
  tearCut: 0.84,        //   はばの どこで ちぎれるか（1に近いほど 小さく ちぎれる）
  tearMin: 80,          //   これより小さい傘は ちぎれない
  stopTub: 0.035, stopMeteor: 0.06,   // 傘に当たった時に 画面が止まる長さ（秒）
  stopGap: 0.8,         //   一度止まったら、この秒は 止めない（強い傘ほど 何度もはじくので、止まりつづけて重くなる）
  pushA: 0.9,           // すべる・飛ぶ時の速くなり方
  walkBack: 60,         // もとの場所へもどる速さ

  /* ---- 雨と濡れ ---- */
  rainVy: 1050,
  wetDrop: 0.62,        // 雨つぶ1つで濡れる量（100でおしまい）
  wetDripMul: 0.8,
  dryCalm: 16,          // 災害を耐えると かわく量
  calmT: 2.6,           // 晴れ間の長さ（秒）。すぎると、かってに次の災害が来る
  runG: 900, runFric: 2.0, runMax: 260,
  dripMerge: 4, dripWait: 0.25, dripG: 1500,
  poolArea: 16,         // くぼみの面積 ÷ これ ＝ たまる雨つぶの数
  poolLoad: 26,         // たまった水の重さ

  /* ---- 落ちてくる物（r＝大きさ / vy＝速さ / dmg＝線の傷み / push＝へこむ勢い / wet＝人に当たった時 / aim＝人から左右どこまでに落ちるか） ---- */
  things: {
    hail:   { kind: 'hail',   r: 9,  vy: 900,  dmg: 22,  push: 240, wet: 6 },
    tub:    { kind: 'tub',    r: 36, vy: 720,  dmg: 60,  push: 620, wet: 30, aim: 170 },
    frog:   { kind: 'frog',   r: 19, vy: 560,  dmg: 9,   push: 260, wet: 3, load: 3.2, sit: [1.6, 3.6], hop: 1 },
    meteor: { kind: 'meteor', r: 25, vy: 820,  dmg: 130, push: 900, wet: 45, blast: 95, aim: 220 },
    // ---- 月額メンバーのおまけ（kind＝動き方：hail は はずむ / tub は 大きく当たる / frog は のっかる / meteor は はじける） ----
    poop:    { kind: 'hail',   r: 11, vy: 680,  dmg: 11,  push: 150, wet: 9 },
    laundry: { kind: 'frog',   r: 27, vy: 230,  dmg: 3,   push: 110, wet: 2, load: 5, sit: [2.6, 5] },
    bucket:  { kind: 'tub',    r: 30, vy: 640,  dmg: 38,  push: 380, wet: 36, aim: 150 },
    gull:    { kind: 'hail',   r: 13, vy: 620,  dmg: 9,   push: 140, wet: 7 },
    jelly:   { kind: 'frog',   r: 19, vy: 480,  dmg: 6,   push: 200, wet: 5, load: 3.6, sit: [2, 4] },
    fish:    { kind: 'hail',   r: 14, vy: 1000, dmg: 22,  push: 230, wet: 8 },
    anchor:  { kind: 'tub',    r: 34, vy: 700,  dmg: 58,  push: 600, wet: 30, aim: 170 },
    iceberg: { kind: 'meteor', r: 29, vy: 790,  dmg: 125, push: 850, wet: 42, blast: 100, aim: 220 }
  },
  boltDmg: 30, boltHigh: 0.16, boltR: 46, boltWarn: 0.8,   // 雷：高い傘ほど 傷みが大きい
  hard: [1.3, 1.05],    // ハードモードの威力（雨・落ちる物・雷に かかる倍率）[ふだん, 最後の hardLast こ]
  hardWind: [1.06, 1],  // ハードモードの風と竜巻（少しの差で飛ばされるので、上げ幅は小さく）[ふだん, 最後]
  hardLast: 3,          // 最後のいくつを ひかえめにするか（もともと山場なので、ここまで上げると だれもクリアできない）
  boltBody: 22          // 傘が頭より低い・ない時に 人に落ちて濡れる量
};

// 災害。上から順に来る。全部に耐えたら クリア
//   t＝秒 / rain＝1秒の雨つぶ / wind＝風 / turn＝とちゅうで風向きが変わる / hail・tub・frog・meteor＝1秒に落ちる数 / bolt＝雷の間かく（秒）
const WAVES = [
  { name: '小雨',   icon: 'rain',    t: 7,  rain: 100 },
  { name: '大雨',   icon: 'heavy',   t: 9,  rain: 330 },
  { name: 'ひょう', icon: 'hail',    t: 9,  rain: 90,  hail: 8 },
  { name: '雷雨',   icon: 'bolt',    t: 10, rain: 260, wind: 0.35, bolt: 2.6 },
  { name: 'たらい', icon: 'tub',     t: 9,  rain: 80,  tub: 1.5 },
  { name: '強風',   icon: 'wind',    t: 9,  rain: 110, wind: 0.82 },
  { name: 'カエル', icon: 'frog',    t: 10, rain: 200, frog: 11 },
  { name: '台風',   icon: 'typhoon', t: 11, rain: 285, wind: 0.88, turn: 1 },
  { name: '竜巻',   icon: 'tornado', t: 11, rain: 310, wind: 0.4, tornado: 1 },
  { name: '隕石',   icon: 'meteor',  t: 10, rain: 0,   meteor: 3.6 }
];
const WAVES_FREE = WAVES.slice();   // 無料の10こ。月額メンバーのおまけで WAVES の中身を入れかえても、これは変わらない
// おやつ：限定の災害を3つ足した13こ（最後は いつもの隕石）
const WAVES_SNACK = [WAVES_FREE[0], WAVES_FREE[1],
  { name: 'ふんの雨',   icon: 'bird',    t: 9,  rain: 60, poop: 6 },
  WAVES_FREE[2], WAVES_FREE[3], WAVES_FREE[4],
  { name: '洗濯物',     icon: 'laundry', t: 10, rain: 180, wind: 0.3, laundry: 3 },
  WAVES_FREE[5], WAVES_FREE[6], WAVES_FREE[7],
  { name: 'バケツ',     icon: 'bucket',  t: 9,  rain: 60, bucket: 2 },
  WAVES_FREE[8], WAVES_FREE[9]];
// ごはん：新しい災害のセット「海の上編」
const WAVES_SEA = [
  { name: 'さざ波',     icon: 'swell',    t: 7,  rain: 100, wind: 0.2 },
  { name: 'カモメ',     icon: 'gull',     t: 9,  rain: 110, gull: 8 },
  { name: '高波',       icon: 'bigwave',  t: 9,  rain: 330, wind: 0.3 },
  { name: 'クラゲ',     icon: 'jelly',    t: 10, rain: 150, jelly: 8 },
  { name: 'トビウオ',   icon: 'fish',     t: 9,  rain: 100, wind: 0.3, fish: 8 },
  { name: 'いかり',     icon: 'anchor',   t: 9,  rain: 80,  anchor: 1.5 },
  { name: '大渦',       icon: 'whirl',    t: 10, rain: 200, wind: 0.8, turn: 1 },
  { name: '高潮',       icon: 'surge',    t: 11, rain: 300, wind: 0.7 },
  { name: '海の嵐',     icon: 'seastorm', t: 11, rain: 270, wind: 0.45, bolt: 2.4 },
  { name: '氷山',       icon: 'iceberg',  t: 10, rain: 0,   iceberg: 3.2 }
];

// 災害ごとの 空と まわりの様子（強さには関係ない）
//   c＝空の色 / a＝色のこさ / n＝雲の数 / flood＝地面の水 / ice＝地面にたまる氷 / glow＝遠くの雷 / big＝せまってくる大きな隕石 / fly＝飛んでくる物
const SKY = {
  draw:    { c: [247, 242, 230], a: 0,    n: 2 },
  calm:    { c: [140, 200, 238], a: 0.42, n: 1 },
  rain:    { c: [150, 165, 190], a: 0.3,  n: 3 },
  heavy:   { c: [84, 106, 146],  a: 0.6,  n: 6, flood: 0.55 },
  hail:    { c: [120, 178, 204], a: 0.5,  n: 4, ice: 1 },
  bolt:    { c: [92, 76, 136],   a: 0.66, n: 6, glow: 1 },
  tub:     { c: [246, 200, 96],  a: 0.45, n: 2 },
  wind:    { c: [204, 168, 88],  a: 0.6,  n: 4, fly: ['paper', 'hat', 'shirt', 'paper'] },
  frog:    { c: [128, 186, 104], a: 0.5,  n: 4 },
  typhoon: { c: [52, 76, 108],   a: 0.72, n: 7, flood: 1, fly: ['kasa', 'sign', 'tile', 'kasa', 'paper'] },
  tornado: { c: [120, 124, 62],  a: 0.66, n: 6, fly: ['tile', 'hat', 'shirt'] },
  meteor:  { c: [214, 84, 48],   a: 0.66, n: 0, big: 1 },
  // 月額メンバーのおまけ
  bird:    { c: [170, 190, 208], a: 0.4,  n: 3 },
  laundry: { c: [178, 212, 232], a: 0.42, n: 3, fly: ['shirt', 'shirt', 'paper'] },
  bucket:  { c: [238, 208, 120], a: 0.4,  n: 2 },
  swell:   { c: [120, 190, 206], a: 0.36, n: 2, flood: 0.3 },
  gull:    { c: [150, 202, 228], a: 0.4,  n: 3, flood: 0.3 },
  bigwave: { c: [62, 112, 152],  a: 0.6,  n: 5, flood: 0.8 },
  jelly:   { c: [128, 160, 204], a: 0.46, n: 4, flood: 0.45 },
  fish:    { c: [96, 180, 192],  a: 0.45, n: 3, flood: 0.4 },
  anchor:  { c: [204, 192, 150], a: 0.4,  n: 2, flood: 0.35 },
  whirl:   { c: [70, 112, 142],  a: 0.62, n: 6, flood: 0.7 },
  surge:   { c: [40, 70, 102],   a: 0.7,  n: 7, flood: 1, fly: ['sign', 'paper'] },
  seastorm:{ c: [56, 66, 112],   a: 0.68, n: 7, flood: 0.9, glow: 1 },
  iceberg: { c: [172, 222, 242], a: 0.5,  n: 1, flood: 0.5 }
};

const PEOPLE = {
  kaisha: { h: 152, head: 21, body: 40 },
  ol:     { h: 150, head: 21, body: 38 }
};

// 飾り。傘をかいた後に1つだけ付けられる。need＝これだけ災害を耐えると もらえる
//   dry＝晴れ間にかわく量 / grip・weight＝足のふんばり・重さ（何倍） / bolt＝雷の傷み（何倍） / frail＝傘の傷み（何倍）
const ITEMS = [
  { id: 'teru',   name: 'てるてる坊主', note: '晴れ間に よくかわく',   need: 0, dry: 32 },
  { id: 'rod',    name: '避雷針',       note: '雷で 傘が傷みにくい',   need: 3, bolt: 0.2 },
  { id: 'boots',  name: '長ぐつ',       note: '風に 飛ばされにくい',   need: 5, grip: 1.18, weight: 1.1 },
  { id: 'ribbon', name: 'リボン',       note: '傘が 少し折れにくい',   need: 7, frail: 0.88 },
  // 月額メンバー（おやつ）の飾り。member＝この段から。loadMul＝カエル・洗濯物の重さ（何倍）/ hitWet＝人に当たった時の濡れ（何倍）
  { id: 'keyring', name: 'カエルのキーホルダー', note: 'のっかられても 平気', need: 0, member: 1, loadMul: 0.4 },
  { id: 'strawhat', name: '麦わら帽子',         note: '人に当たっても 濡れにくい', need: 0, member: 1, hitWet: 0.55 }
];

// 称号（耐えた災害の数がこれ以上）
const TITLES = [
  { min: 0,  name: 'ただの棒' },
  { min: 1,  name: 'コンビニのビニール傘' },
  { min: 3,  name: 'おりたたみ傘' },
  { min: 5,  name: 'たよれる置き傘' },
  { min: 7,  name: '鉄骨の傘' },
  { min: 9,  name: '歩く要塞' },
  { min: 10, name: '最強の傘' }
];

const WORDS = {
  title: '傘かいて！',
  hint: '最強の傘を かいてみて', hint2: 'かけるのは1回だけ 最後まで耐えられる？',
  next: 'つぎは', survived: '耐えた！', barely: 'ギリギリ…', got: 'もらった！', lock: n => `${n}を耐えると もらえる`, list: 'これから来る災害', clear: '最後まで 耐えた！', welcome: 'どうぞ',
  hardList: 'これから来る災害（ハード）', hard: 'ハード', hardName: 'ハードモード', opened: 'ひらいた！', hardTitle: '伝説の傘', lockHard: n => `${n}を耐えると ハードが ひらく`,
  memberOnly: '月額メンバー限定です', memberWhere: '下の「月額メンバーの方はこちら」から', seaOnly: '海の上編は ごはんプランの おまけです', bonusBtn: '★ おまけ', bonusName: { snack: '★ 限定の災害', sea: '★ 海の上編' }, bonusList: { snack: 'これから来る災害（限定入り）', sea: 'これから来る災害（海の上）' }, bonusTag: { snack: '限定の災害', sea: '海の上編' }, supporter: '★ サポーター',
  sneeze: 'へっくし！', fly: 'あ〜れ〜', full: '満員',
  resultHead: 'わたしの最強の傘', first: 'さいしょ', last: 'さいご',
  until: 'まで 耐えた', none: 'なにも耐えられなかった', sec: '秒', best: 'じこベスト',
  share: (name, sec, title, clear, hard, bonus) => (hard ? '【ハードモード】\n' : '') + (bonus ? `【★おまけ：${bonus}】\n` : '') + (clear ? `わたしの最強の傘は 最後まで 耐えました！（${sec}秒）` : name ? `わたしの最強の傘は「${name}」まで 耐えました（${sec}秒）` : `わたしの最強の傘は なにも耐えられませんでした（${sec}秒）`) + `\n称号：${title}\n#傘かいて`
};
