// ブログの記事データ（新しいゲームを公開するたびに、自動で下に1件ずつ追加されます）
window.POSTS = [
  {
    id: "game001", no: 1, date: "2026-11-30", icon: "🐉",
    ja: { title: "ドラゴンアタック", body: "完全無料！10秒間の連打でドラゴンを何体倒せるか勝負！ボスの画像は好きな写真に変えられます。" },
    en: { title: "Dragon Attack", body: "100% free! Tap like crazy for 10 seconds. How many dragons can you beat? Use your own boss image!" }
  },
  {
    id: "game002", no: 2, date: "2026-12-01", icon: "👁️",
    ja: { title: "メデューサの眼光", body: "完全無料！メデューサの目が光った瞬間にタップ！5回の平均反応速度で勝負。フライングすると石にされます。" },
    en: { title: "Medusa's Gaze", body: "100% free! Tap the instant Medusa's eyes glow! Your score is the average of 5 tries. Tap too early and you turn to stone!" }
  },
  {
    id: "game003", no: 3, date: "2026-12-02", icon: "🛒",
    ja: { title: "トロッコ大脱出", body: "完全無料！トロッコでゴブリンから逃げろ！9.5秒以内で止まると捕まり、10.5秒を過ぎると崖から転落。10秒ちょうどでブレーキ！" },
    en: { title: "Mine Cart Escape", body: "100% free! Flee the goblins by mine cart! Brake by 9.5s and they catch you; at 10.5s you fly off the cliff. Stop at 10!" }
  },
  {
    id: "game004", no: 4, date: "2026-12-03", icon: "🔨",
    ja: { title: "ゴブリンたたき", body: "完全無料！穴から出てくるゴブリンを30秒たたきまくれ！金ゴブリンは高得点、妖精をたたくと減点。" },
    en: { title: "Whack-a-Goblin", body: "100% free! Whack goblins popping out of holes for 30 seconds! Gold ones score big — but don't hit the fairy." }
  },
  {
    id: "game005", no: 5, date: "2026-12-04", icon: "🔮",
    ja: { title: "ルーンラッシュ", body: "完全無料！古代の石板の封印を解け！ルーンを1から25まで順にタッチ。60秒を過ぎると罠が発動する。" },
    en: { title: "Rune Rush", body: "100% free! Break the seal on the ancient tablet! Touch the runes from 1 to 25 in order — take 60 seconds and the trap springs." }
  },
  {
    id: "game006", no: 6, date: "2026-12-05", icon: "🧪",
    ja: { title: "ポーションパニック", body: "完全無料！文字の意味にだまされず「インクの色」の薬瓶を選べ！呪いの巻物では文字の意味で答える30秒勝負。" },
    en: { title: "Potion Panic", body: "100% free! Pick the potion matching the INK color, not the word! On cursed scrolls, match the word instead. 30 seconds." }
  },
  // ここに新しい記事が入ります
];
