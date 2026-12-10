import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  CATEGORY_LABELS,
} from "@/lib/categories";
import { CERTS, CHECKED_AT, USES, getCert, jobUrl } from "@/lib/shikaku";

type Props = { params: Promise<{ cert: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCert((await params).cert);
  if (!c) return {};
  return {
    title: `${c.shortName}とは?受験料・難易度・取り方と年収への効き方【2026年】`,
    description: `${c.name}(${c.org})の受験料、試験の受け方、仕事での使い方を整理。${c.needed} 関係する職種の平均年収(厚労省job tag)と求人の月給の目安も載せています。`,
  };
}

export default async function CertPage({ params }: Props) {
  const c = getCert((await params).cert);
  if (!c) notFound();
  const related = CERTS.filter(
    (x) =>
      x.slug !== c.slug &&
      x.categories.some((cat) => c.categories.includes(cat)),
  );
  const jobs = [...c.jobs].sort((a, b) => a.income - b.income);

  return (
    <div>
      <section className="bg-gradient-to-br from-indigo-500 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 py-9 sm:py-12">
          <p className="text-indigo-200 text-sm font-medium mb-2">
            <Link href="/shikaku" className="underline">
              資格ガイド
            </Link>{" "}
            › {c.kind}
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight mb-3">
            {c.name}
          </h1>
          <p className="text-indigo-50 leading-relaxed max-w-3xl">{c.lead}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {c.categories.map((cat) => (
              <span
                key={cat}
                className="text-xs bg-white/15 rounded-full px-2.5 py-1"
              >
                {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}向け
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* ひと目でわかる */}
        <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-5 sm:p-6">
          <p className="text-sm font-bold text-indigo-700 mb-3">
            ひと目でわかる{c.shortName}
          </p>
          <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <div>
              <dt className="text-gray-500">主催</dt>
              <dd className="font-semibold text-gray-900">{c.org}</dd>
            </div>
            <div>
              <dt className="text-gray-500">試験の受け方</dt>
              <dd className="font-semibold text-gray-900">{c.exam.format}</dd>
            </div>
            <div>
              <dt className="text-gray-500">受験資格</dt>
              <dd className="font-semibold text-gray-900">{c.exam.who}</dd>
            </div>
            <div>
              <dt className="text-gray-500">最初に受けるなら</dt>
              <dd className="font-semibold text-gray-900">{c.firstLevel}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-gray-500">仕事に必須?</dt>
              <dd className="font-semibold text-gray-900">{c.needed}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-gray-500 mb-1">年収への効き方</dt>
              <dd className="flex flex-wrap gap-1.5">
                {c.uses.map((u) => (
                  <span
                    key={u}
                    className="text-xs px-2 py-0.5 rounded bg-white text-indigo-700 border border-indigo-200"
                  >
                    {USES[u].icon} {USES[u].label}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            {c.shortName}が役立つ場面
          </h2>
          <ul className="space-y-1.5">
            {c.canDo.map((x) => (
              <li key={x} className="flex gap-2 text-gray-800 leading-relaxed">
                <span className="text-indigo-500">✔</span>
                {x}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            受験料と試験の受け方
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm min-w-[420px]">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-3 py-2 text-left">級・レベル</th>
                  <th className="px-3 py-2 text-left">受験料(税込)</th>
                  <th className="px-3 py-2 text-left">合格率</th>
                </tr>
              </thead>
              <tbody>
                {c.levels.map((l) => (
                  <tr key={l.name} className="border-t border-gray-100">
                    <td className="px-3 py-2 font-semibold">{l.name}</td>
                    <td className="px-3 py-2">{l.fee}</td>
                    <td className="px-3 py-2 text-gray-700">
                      {l.pass ?? "公表なし"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <dl className="mt-4 grid gap-2 text-sm">
            <div>
              <dt className="inline font-semibold text-gray-900">実施時期:</dt>
              <dd className="inline text-gray-700">{c.exam.when}</dd>
            </div>
            {c.exam.study && (
              <div>
                <dt className="inline font-semibold text-gray-900">
                  学習時間の目安:
                </dt>
                <dd className="inline text-gray-700">{c.exam.study}</dd>
              </div>
            )}
            {c.exam.validity && (
              <div>
                <dt className="inline font-semibold text-gray-900">
                  有効期限:
                </dt>
                <dd className="inline text-gray-700">{c.exam.validity}</dd>
              </div>
            )}
          </dl>
          <p className="text-xs text-gray-500 mt-3">
            {CHECKED_AT}
            時点で主催団体の公式ページを確認した内容です。受験料や日程は改定されることがあるので、申し込み前に公式ページで確認してください。
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            年収への効き方
          </h2>
          <p className="text-gray-800 leading-relaxed mb-4">{c.useNote}</p>
          <h3 className="font-bold text-gray-900 mb-2">
            関係する職種の年収の目安
          </h3>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm min-w-[440px]">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-3 py-2 text-left">職業(job tag)</th>
                  <th className="px-3 py-2 text-right">平均年収</th>
                  <th className="px-3 py-2 text-right">求人の月給</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id} className="border-t border-gray-100">
                    <td className="px-3 py-2">
                      <a
                        href={jobUrl(j.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-700 hover:underline"
                      >
                        {j.name}
                      </a>
                    </td>
                    <td className="px-3 py-2 text-right font-semibold tabular-nums">
                      {j.income}万円
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {j.monthlyOffer}万円
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2 leading-relaxed">
            平均年収はその職業で働く人全体の平均(令和7年賃金構造基本統計調査を加工)で、資格を持つ人だけの年収ではありません。求人の月給は令和7年度のハローワーク求人の平均で、未経験で入るときの目安です。出典:厚生労働省
            職業情報提供サイト(job tag)。
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            合格に近づくコツ
          </h2>
          <ul className="space-y-2">
            {c.tips.map((t) => (
              <li key={t} className="flex gap-2 text-gray-800 leading-relaxed">
                <span className="text-indigo-500">・</span>
                {t}
              </li>
            ))}
          </ul>
        </section>

        {c.articles.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              あわせて読みたい記事
            </h2>
            <ul className="space-y-2">
              {c.articles.map((a) => (
                <li key={a.href}>
                  <Link
                    href={a.href}
                    className="text-indigo-700 hover:underline"
                  >
                    {a.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">よくある質問</h2>
          <div className="space-y-4">
            {c.faq.map((f) => (
              <div
                key={f.q}
                className="rounded-xl border border-gray-200 bg-white p-5"
              >
                <h3 className="font-bold text-gray-900 mb-2">Q. {f.q}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  A. {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-base font-bold text-gray-900 mb-2">出典</h2>
          <ul className="text-xs text-gray-600 space-y-1">
            {c.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              厚生労働省 職業情報提供サイト(job tag)各職業ページ({CHECKED_AT}
              取得)
            </li>
          </ul>
        </section>

        {related.length > 0 && (
          <section className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <h2 className="font-bold text-gray-900 mb-3">
              同じ職種で役立つほかの資格
            </h2>
            <div className="flex flex-wrap gap-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/shikaku/${r.slug}`}
                  className={`text-sm px-3 py-1.5 rounded-full border bg-white hover:border-indigo-300 ${CATEGORY_COLORS[r.categories[0]].text}`}
                >
                  {r.shortName}
                </Link>
              ))}
            </div>
            <Link
              href="/shikaku"
              className="inline-block mt-4 text-sm text-indigo-700 hover:underline"
            >
              資格一覧と職種の年収の目安へ →
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
