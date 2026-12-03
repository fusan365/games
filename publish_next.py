#!/usr/bin/env python3
"""予約公開スクリプト：queue の中の次のゲームを1本だけ公開する。

使い方（リポジトリの main を作業ツリーにした状態で）:
  python3 publish_next.py <queueフォルダ> <公開日 YYYY-MM-DD>
- main にまだ無い一番若い番号のゲームを queue からコピーする
- トップページ index.html の GAMES に、その日付でカードを足す
- 準備中カード（NEXT）を次のゲームに変える
- ブログ blog/posts.js に紹介記事を1件足す
公開したゲームの id を標準出力に出す。公開するものが無ければ何もしない。
"""
import json, os, re, shutil, sys

qdir, date = sys.argv[1], sys.argv[2]
q = json.load(open(os.path.join(qdir, "queue.json"), encoding="utf-8"))
todo = [g for g in q["order"] if not os.path.exists(os.path.join(g, "index.html"))]
if not todo:
    print("NOTHING")
    sys.exit(0)
gid = todo[0]
shutil.copytree(os.path.join(qdir, gid), gid, dirs_exist_ok=True)

h = open("index.html", encoding="utf-8").read()
entry = re.sub(r'date: "\d{4}-\d{2}-\d{2}"', 'date: "' + date + '"', q["entries"][gid])
anchor = "  ];\n\n  // 次に公開予定のゲーム"
assert anchor in h, "トップページの GAMES の終わりが見つかりません"
if 'id: "' + gid + '"' not in h:
    h = h.replace(anchor, entry + anchor, 1)
nx = q["next_after"].get(gid)
if nx:
    h = re.sub(r'const NEXT = \{[^\n]*\};',
               'const NEXT = { icon: "%s", ja: "%s", en: "%s" };' % (nx["icon"], nx["ja"], nx["en"]), h, count=1)
open("index.html", "w", encoding="utf-8").write(h)

# ブログ（blog/posts.js）にも記事を1件追加する
bp = os.path.join("blog", "posts.js")
if os.path.exists(bp) and gid in q.get("blog", {}):
    b = open(bp, encoding="utf-8").read()
    banchor = "  // ここに新しい記事が入ります\n"
    assert banchor in b, "ブログの記事データの終わりが見つかりません"
    if 'id: "' + gid + '"' not in b:
        post = re.sub(r'date: "\d{4}-\d{2}-\d{2}"', 'date: "' + date + '"', q["blog"][gid])
        b = b.replace(banchor, post + banchor, 1)
        open(bp, "w", encoding="utf-8").write(b)
print(gid)
