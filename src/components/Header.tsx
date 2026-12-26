import Link from "next/link";
import { CATEGORY_LABELS, VALID_CATEGORIES } from "@/lib/categories";
import MobileMenu from "@/components/MobileMenu";

const NAV_LINKS = [
  { href: "/blog", label: "記事一覧" },
  { href: "/roadmap", label: "ロードマップ" },
  { href: "/resume", label: "履歴書作成" },
  { href: "/shikaku", label: "資格" },
  ...VALID_CATEGORIES.map((cat) => ({
    href: `/categories/${cat}`,
    label: CATEGORY_LABELS[cat],
  })),
];

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="relative max-w-5xl mx-auto px-4 flex items-center justify-between h-14 lg:h-16 whitespace-nowrap">
        <Link href="/" className="font-bold text-[15px] lg:text-[17px] text-gray-900">
          オフィスワーク<span className="text-indigo-700">転職ナビ</span>
        </Link>

        <nav aria-label="メインメニュー" className="hidden lg:flex items-center gap-5">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="py-2 text-sm text-gray-700 hover:text-indigo-700 transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
          <Link href="/blog" className="px-2 py-2.5 text-[13px] text-gray-700">
            記事一覧
          </Link>
          <MobileMenu links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
