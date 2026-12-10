import Link from "next/link";
import { CATEGORY_LABELS, type Category } from "@/lib/categories";
import { CERTS } from "@/lib/shikaku";

export default function ShikakuBox({ category }: { category: Category }) {
  const certs = CERTS.filter((c) => c.categories.includes(category)).slice(
    0,
    4,
  );
  if (certs.length === 0) return null;
  return (
    <aside className="mt-10 rounded-xl border border-indigo-200 bg-indigo-50 p-5">
      <p className="font-bold text-gray-900 mb-1">
        🎓 {CATEGORY_LABELS[category]}で役立つ資格と年収の目安
      </p>
      <p className="text-sm text-gray-600 mb-3">
        受験料・試験の受け方・年収への効き方を資格ごとにまとめています。
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        {certs.map((c) => (
          <Link
            key={c.slug}
            href={`/shikaku/${c.slug}`}
            className="text-sm px-3 py-1.5 rounded-full border border-indigo-200 bg-white text-indigo-700 hover:border-indigo-400"
          >
            {c.shortName}
          </Link>
        ))}
      </div>
      <Link
        href="/shikaku"
        className="text-sm font-semibold text-indigo-700 hover:underline"
      >
        資格一覧と職種の年収を見る →
      </Link>
    </aside>
  );
}
