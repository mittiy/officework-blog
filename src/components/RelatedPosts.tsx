import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { getRelatedPosts } from "@/lib/related";
import { getThumbPath } from "@/lib/thumbs";

type Props = {
  post: PostMeta;
};

/** 記事の下に出す関連記事(ビルド時に自動で選ぶ) */
export default async function RelatedPosts({ post }: Props) {
  const related = await getRelatedPosts(post.id);
  if (related.length === 0) return null;

  return (
    <section className="mt-10" aria-labelledby="related-posts">
      <h2
        id="related-posts"
        className="text-lg font-bold text-gray-900 mb-4"
      >
        あわせて読みたい記事
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {related.map((p) => {
          const thumb = getThumbPath(p.id);
          return (
            <li key={p.id}>
              <Link
                href={`/blog/${p.category}/${p.id}`}
                className="group flex h-full gap-3 rounded-xl border border-gray-200 bg-white p-3 transition-shadow hover:shadow-md"
              >
                {thumb && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={thumb}
                    alt=""
                    width={1200}
                    height={675}
                    loading="lazy"
                    className="w-28 shrink-0 self-start rounded-lg aspect-video object-cover"
                  />
                )}
                <span className="self-start text-sm font-medium leading-snug text-gray-800 line-clamp-3 group-hover:text-indigo-600">
                  {p.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
