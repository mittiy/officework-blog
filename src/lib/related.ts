import { getAllPosts, type Post, type PostMeta } from "./posts";

const MAX = 4;

// どの記事にも出てきて、近さの手がかりにならない語
const STOP_WORDS = new Set([
  "コールセンター",
  "オンライン",
  "オンライン秘書",
  "運用代行",
  "SNS",
  "SNS運用代行",
  "ポイント",
  "年版",
  "仕事",
  "確認",
  "記事",
  "紹介",
  "まとめ",
]);

/** 漢字・カタカナ・英字のまとまりを取り出す(簡易的な単語分割) */
function words(text: string): Set<string> {
  const found = text.match(/[一-龠々]{2,}|[ァ-ヶー]{3,}|[A-Za-z]{3,}/g) ?? [];
  return new Set(found.filter((w) => !STOP_WORDS.has(w)));
}

function overlap(a: Set<string>, b: Set<string>): number {
  let n = 0;
  for (const w of a) if (b.has(w)) n++;
  return n;
}

function score(a: Post, b: Post): number {
  let s = 0;
  if (a.category === b.category) s += 3;
  s += overlap(new Set(a.tags), new Set(b.tags)) * 3;
  s += overlap(words(a.title), words(b.title)) * 2;
  s += overlap(words(a.excerpt), words(b.excerpt)) * 0.5;
  return s;
}

let cache: Map<string, PostMeta[]> | null = null;

/**
 * 全記事ぶんの関連記事をまとめて決める(ビルド中は1回だけ計算)。
 * 近い記事を選びつつ、すでに何度も選ばれた記事は少し後ろに回し、
 * どの記事にも最低1本は他の記事からのリンクが付くようにする。
 */
async function buildRelatedMap(): Promise<Map<string, PostMeta[]>> {
  const posts = await getAllPosts();
  const inbound = new Map<string, number>(posts.map((p) => [p.id, 0]));
  const picked = new Map<string, Post[]>();

  for (const post of posts) {
    const list = posts
      // 本文ですでに紹介している記事は、重複を避けるため除く
      .filter((p) => p.id !== post.id && !post.content.includes(`/${p.id}"`))
      .map((p) => ({
        p,
        s: score(post, p) - Math.max(0, inbound.get(p.id)! - 4) * 0.8,
      }))
      .sort(
        (x, y) =>
          y.s - x.s || y.p.publishedAt.localeCompare(x.p.publishedAt)
      )
      .slice(0, MAX)
      .map((x) => x.p);
    picked.set(post.id, list);
    for (const p of list) inbound.set(p.id, inbound.get(p.id)! + 1);
  }

  // どこからも選ばれなかった記事は、いちばん近い記事の4枠目と入れ替える
  for (const orphan of posts.filter((p) => inbound.get(p.id) === 0)) {
    const host = posts
      .filter((p) => {
        const list = picked.get(p.id)!;
        const last = list[list.length - 1];
        return p.id !== orphan.id && last && inbound.get(last.id)! > 1;
      })
      .sort((x, y) => score(orphan, y) - score(orphan, x))[0];
    if (!host) continue;
    const list = picked.get(host.id)!;
    const removed = list.pop()!;
    inbound.set(removed.id, inbound.get(removed.id)! - 1);
    list.push(orphan);
    inbound.set(orphan.id, 1);
  }

  return picked;
}

export async function getRelatedPosts(id: string): Promise<PostMeta[]> {
  cache ??= await buildRelatedMap();
  return cache.get(id) ?? [];
}
