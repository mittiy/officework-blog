import Link from "next/link";

// 検索で実際に読まれている悩みを中心に6つ。記事を差し替えるときはここだけ直す
const WORRY_LINKS = [
  { label: "喉が痛い・声が出ない", href: "/blog/callcenter/callcenter-nodo-itai-yasumu" },
  { label: "電話対応が怖い", href: "/blog/callcenter/callcenter-denwa-kowai" },
  { label: "「きつい」は本当?", href: "/blog/callcenter/callcenter-kitsui-yametoke" },
  { label: "志望動機が書けない", href: "/blog/callcenter/callcenter-shibodoki" },
  { label: "在宅で働きたい", href: "/blog/secretary/online-hisho-shigoto-naiyo" },
  { label: "SNSの仕事を始めたい", href: "/blog/sns/sns-unyodaiko-hajimekata" },
] as const;

export default function HomeHero() {
  return (
    <section className="relative bg-indigo-50 lg:min-h-[600px]">
      {/* スマホは上、PCは右側いっぱいに写真を置く */}
      <picture>
        <source media="(min-width: 1024px)" srcSet="/hero/hero-pc.webp" width={1024} height={1290} />
        <img
          src="/hero/hero-sp.webp"
          alt=""
          width={1536}
          height={600}
          fetchPriority="high"
          className="block w-full h-[200px] sm:h-[340px] object-cover object-[58%_30%] lg:object-[60%_30%] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[39%]"
        />
      </picture>

      <div className="relative max-w-5xl mx-auto px-4 pt-5 pb-8 sm:py-10 lg:py-12">
        <div className="lg:w-[560px]">
          <h1 className="text-[clamp(1.375rem,6.4vw,1.625rem)] sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.4] sm:leading-[1.4] lg:leading-[1.4] text-gray-900 [font-feature-settings:'palt']">
            電話の仕事も、在宅の仕事も。
            <br />
            未経験からの始め方<span className="hidden sm:inline">がわかる</span>
          </h1>
          <p className="mt-2 sm:mt-4 text-sm sm:text-base leading-relaxed text-gray-700">
            コールセンター・SNS運用代行・オンライン秘書の仕事を、
            <br className="hidden sm:inline" />
            いまの悩みから調べられる転職ガイドです。
          </p>

          <h2 className="mt-4 sm:mt-6 mb-2.5 text-sm sm:text-base font-bold text-gray-900">
            気になることから探す
          </h2>
          <ul className="grid grid-cols-2 gap-2 sm:gap-2.5">
            {WORRY_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex h-full items-center justify-between gap-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-3 sm:px-4 sm:py-3.5 text-[13px] sm:text-[15px] font-semibold leading-snug text-gray-900 hover:border-indigo-500 hover:text-indigo-700 transition-colors"
                >
                  {label}
                  <span aria-hidden className="text-lg leading-none text-indigo-700">
                    ›
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-2 sm:gap-3">
            <Link
              href="/roadmap"
              className="rounded-lg border border-indigo-700 bg-indigo-700 px-6 py-3 sm:py-3.5 text-center text-[15px] sm:text-base font-bold text-white hover:bg-indigo-800 transition-colors"
            >
              始め方を6ステップで見る
            </Link>
            <Link
              href="/resume"
              className="rounded-lg border border-indigo-700 bg-white px-6 py-3 sm:py-3.5 text-center text-[15px] sm:text-base font-bold text-indigo-700 hover:bg-indigo-100 transition-colors"
            >
              履歴書を無料で作る
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
