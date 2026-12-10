import type { Metadata } from "next";
import Link from "next/link";
import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  CATEGORY_LABELS,
  VALID_CATEGORIES,
} from "@/lib/categories";
import {
  CATEGORY_JOBS,
  CERTS,
  CHECKED_AT,
  USES,
  freelanceExamples,
  jobUrl,
  type Cert,
  type Use,
} from "@/lib/shikaku";

export const metadata: Metadata = {
  title:
    "コールセンター・SNS運用代行・オンライン秘書の資格一覧｜費用・取り方と年収の目安【2026年】",
  description:
    "在宅・オフィスワーク3職種で役立つ資格を、受験料・試験方式・年収への効き方で整理。どの職種も必須の資格はありません。何のために取るかと、公的統計(厚労省job tag)で見る職種の平均年収・求人の月給の目安もまとめました。",
};

const USE_ORDER: Use[] = ["proof", "range", "rate", "allowance"];

function UseBadges({ uses }: { uses: Use[] }) {
  return (
    <span className="flex flex-wrap gap-1">
      {uses.map((u) => (
        <span
          key={u}
          className="text-[11px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100 whitespace-nowrap"
        >
          {USES[u].icon} {USES[u].label}
        </span>
      ))}
    </span>
  );
}

function feeSummary(c: Cert) {
  if (c.levels.length === 1) return c.levels[0].fee;
  const first = c.levels.find((l) => l.name === c.firstLevel) ?? c.levels[0];
  return `${first.name} ${first.fee}`;
}

const FAQ = [
  {
    q: "コールセンターやオンライン秘書の仕事に、資格は必要ですか?",
    a: "どの職種も、法律で決まった必須の資格はありません。未経験歓迎の求人も多く、資格よりも研修についていけるか、PC操作や文章のやり取りができるかが見られます。資格は「基礎がある」と示す材料や、仕事の幅を広げる手段として考えるのがおすすめです。",
  },
  {
    q: "資格を取れば年収は上がりますか?",
    a: "資格だけで年収が決まることはほとんどありません。会社によって資格手当がある場合や、SV・リーダーへの昇格、業務委託での単価交渉の材料になる場合に効いてきます。このページでは資格ごとに「どう効くか」を4つの型で示しています。",
  },
  {
    q: "このページの年収は、資格を持っている人の年収ですか?",
    a: "いいえ。厚生労働省の職業情報提供サイト(job tag)が公表している、その職業で働く人全体の平均年収(令和7年賃金構造基本統計調査を加工)です。年齢や経験年数、勤務地で大きく違い、未経験で入ったときの年収とも違います。入口の目安には、あわせて載せている「求人賃金(月額)」を見てください。",
  },
  {
    q: "業務委託(フリーランス)で働く場合の年収は?",
    a: "業務委託は会社員の統計の対象外で、収入は「単価×稼働時間」で決まります。このページの換算表は統計ではなく単純な計算例です。単価の決め方は関連記事で解説しています。",
  },
];

export default function ShikakuPage() {
  const examples = freelanceExamples([1000, 1500, 2000], [40, 80, 120]);
  return (
    <div>
      <section className="bg-gradient-to-br from-indigo-500 to-indigo-700 text-white">
        <div className="max-w-5xl mx-auto px-4 py-10 sm:py-14">
          <p className="text-indigo-200 text-sm font-semibold mb-2">
            🎓 資格ガイド
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight mb-4">
            コールセンター・SNS運用代行・
            <br className="hidden sm:block" />
            オンライン秘書の資格一覧
          </h1>
          <p className="text-indigo-100 leading-relaxed max-w-3xl">
            在宅・オフィスワークの3職種で役立つ資格を、受験料・試験方式・年収への効き方で整理しました。あわせて、公的統計で見る職種の平均年収と、求人の月給の目安も載せています。(
            {CHECKED_AT}時点)
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* 結論 */}
        <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-5 sm:p-6">
          <p className="text-sm font-bold text-indigo-700 mb-2">先に結論</p>
          <ul className="space-y-1.5 text-gray-800 text-sm sm:text-base leading-relaxed">
            <li>
              ・3職種とも、<strong>仕事をするのに必須の資格はありません</strong>
              。未経験歓迎の求人・案件が中心です。
            </li>
            <li>
              ・資格は「基礎がある」と示す材料、仕事の幅を広げる手段、単価や役割を上げる材料として使います。
            </li>
            <li>
              ・迷ったら、受験料が安く在宅で受けられるものから。コールセンターは電話応対技能検定、オンライン秘書は秘書検定かMOS、SNS運用代行はSNSエキスパート検定の初級か、無料で受けられるGoogle広告の認定資格が入りやすい選択肢です。
            </li>
          </ul>
        </div>

        {/* 目次 */}
        <nav className="mt-8 rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-bold text-gray-900 mb-2">
            このページの内容
          </p>
          <ol className="list-decimal list-inside text-sm text-indigo-700 space-y-1">
            <li>
              <a href="#list" className="hover:underline">
                職種別の資格一覧
              </a>
            </li>
            <li>
              <a href="#uses" className="hover:underline">
                資格と年収の関係(4つの型)
              </a>
            </li>
            <li>
              <a href="#income" className="hover:underline">
                職種の年収と求人の月給の目安
              </a>
            </li>
            <li>
              <a href="#freelance" className="hover:underline">
                業務委託で働く場合の年収の計算例
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:underline">
                よくある質問
              </a>
            </li>
          </ol>
        </nav>

        {/* 一覧 */}
        <section id="list" className="mt-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            職種別の資格一覧
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            受験料は主催団体の公式ページで確認した税込の金額です({CHECKED_AT}
            時点)。改定されることがあるので、申し込み前に公式ページで確認してください。
          </p>
          {VALID_CATEGORIES.map((cat) => {
            const certs = CERTS.filter((c) => c.categories.includes(cat));
            const colors = CATEGORY_COLORS[cat];
            return (
              <div key={cat} className="mb-10">
                <h3 className={`text-lg font-bold mb-3 ${colors.text}`}>
                  {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}の資格
                </h3>
                <div className="hidden sm:block overflow-x-auto rounded-xl border border-gray-200">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-700">
                      <tr>
                        <th className="px-3 py-2 text-left">資格</th>
                        <th className="px-3 py-2 text-left">受験料(税込)</th>
                        <th className="px-3 py-2 text-left">試験の受け方</th>
                        <th className="px-3 py-2 text-left">年収への効き方</th>
                      </tr>
                    </thead>
                    <tbody>
                      {certs.map((c) => (
                        <tr
                          key={c.slug}
                          className="border-t border-gray-100 align-top"
                        >
                          <td className="px-3 py-2.5">
                            <Link
                              href={`/shikaku/${c.slug}`}
                              className="font-semibold text-indigo-700 hover:underline"
                            >
                              {c.shortName}
                            </Link>
                            <span className="block text-xs text-gray-500">
                              {c.kind}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 text-gray-800">
                            {feeSummary(c)}
                          </td>
                          <td className="px-3 py-2.5 text-gray-700">
                            {c.exam.format}
                          </td>
                          <td className="px-3 py-2.5">
                            <UseBadges uses={c.uses} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="sm:hidden space-y-2">
                  {certs.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/shikaku/${c.slug}`}
                      className="block rounded-xl border border-gray-200 bg-white p-4 hover:border-indigo-300"
                    >
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="font-bold text-indigo-700">
                          {c.shortName}
                        </span>
                        <span className="text-xs text-gray-500">{c.kind}</span>
                      </div>
                      <p className="text-sm text-gray-800 mt-1">
                        {feeSummary(c)}
                      </p>
                      <p className="text-xs text-gray-600 mt-0.5 mb-2">
                        {c.exam.format}
                      </p>
                      <UseBadges uses={c.uses} />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* 4つの型 */}
        <section id="uses" className="mt-4 scroll-mt-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            資格と年収の関係(4つの型)
          </h2>
          <p className="text-sm text-gray-600 mb-5">
            オフィスワークの資格は、持っているだけで給料が上がるものは多くありません。どう効くかで4つに分けると、取る順番を決めやすくなります。
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {USE_ORDER.map((u) => {
              const list = CERTS.filter((c) => c.uses.includes(u));
              return (
                <div
                  key={u}
                  className="rounded-xl border border-gray-200 bg-white p-5"
                >
                  <p className="font-bold text-gray-900 mb-1">
                    {USES[u].icon} {USES[u].label}
                  </p>
                  <p className="text-sm text-gray-600 mb-3">{USES[u].desc}</p>
                  <p className="text-xs text-gray-500">
                    該当する資格:{" "}
                    {list.length
                      ? list.map((c, i) => (
                          <span key={c.slug}>
                            {i > 0 && "・"}
                            <Link
                              href={`/shikaku/${c.slug}`}
                              className="text-indigo-700 hover:underline"
                            >
                              {c.shortName}
                            </Link>
                          </span>
                        ))
                      : "なし"}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 年収 */}
        <section id="income" className="mt-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            職種の年収と求人の月給の目安
          </h2>
          <p className="text-sm text-gray-600 mb-5 leading-relaxed">
            厚生労働省の職業情報提供サイト(job
            tag)の数字です。「平均年収」はその職業で働く人全体の平均(令和7年賃金構造基本統計調査を加工)で、年齢・経験・勤務地によって大きく違います。未経験で入るときの目安には「求人の月給」(令和7年度のハローワーク求人の平均)を見てください。SNS運用代行・オンライン秘書にぴったり当てはまる職業はないため、近い職業を並べています。
          </p>
          {VALID_CATEGORIES.map((cat) => (
            <div key={cat} className="mb-6">
              <h3 className={`font-bold mb-2 ${CATEGORY_COLORS[cat].text}`}>
                {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}に近い職業
              </h3>
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm min-w-[520px]">
                  <thead className="bg-gray-50 text-gray-700">
                    <tr>
                      <th className="px-3 py-2 text-left">職業(job tag)</th>
                      <th className="px-3 py-2 text-right">平均年収</th>
                      <th className="px-3 py-2 text-right">平均年齢</th>
                      <th className="px-3 py-2 text-right">求人の月給</th>
                      <th className="px-3 py-2 text-right">求人倍率</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CATEGORY_JOBS[cat].map((j) => (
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
                          {j.age}歳
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums">
                          {j.monthlyOffer}万円
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums">
                          {j.ratio}倍
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p className="text-xs text-gray-500">
            出典:厚生労働省 職業情報提供サイト(job
            tag)各職業ページの「賃金(年収)」「年齢」(令和7年賃金構造基本統計調査を加工)、「求人賃金(月額)」「有効求人倍率」(令和7年度)。
            {CHECKED_AT}に取得。job
            tagは近い職業を同じ統計の分類でまとめて集計しているため、別の職業が同じ数字になることがあります。
          </p>
        </section>

        {/* 業務委託 */}
        <section id="freelance" className="mt-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            業務委託で働く場合の年収の計算例
          </h2>
          <p className="text-sm text-gray-600 mb-5 leading-relaxed">
            SNS運用代行やオンライン秘書は業務委託(フリーランス)の働き方も多く、上の統計の対象外です。収入は「時給換算の単価
            ×
            稼働時間」で決まります。下の表は統計ではなく単純な計算例で、経費や税金・社会保険料を引く前の金額です。
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm min-w-[460px]">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-3 py-2 text-left">時給換算</th>
                  {examples[0].rows.map((r) => (
                    <th key={r.hours} className="px-3 py-2 text-right">
                      月{r.hours}時間
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {examples.map((e) => (
                  <tr key={e.rate} className="border-t border-gray-100">
                    <td className="px-3 py-2 font-semibold">
                      {e.rate.toLocaleString()}円
                    </td>
                    {e.rows.map((r) => (
                      <td
                        key={r.hours}
                        className="px-3 py-2 text-right tabular-nums"
                      >
                        年{(r.yearly / 10000).toLocaleString()}万円
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-4">
            単価の決め方は
            <Link
              href="/blog/secretary/secretary-ryokin-kimekata"
              className="text-indigo-700 hover:underline mx-1"
            >
              オンライン秘書の料金の決め方
            </Link>
            や
            <Link
              href="/blog/sns/sns-tanka-kosho"
              className="text-indigo-700 hover:underline mx-1"
            >
              SNS運用代行の値上げ交渉
            </Link>
            で解説しています。扶養や税金が気になる場合は
            <Link
              href="/blog/secretary/secretary-nenshu-kabe-178-2026"
              className="text-indigo-700 hover:underline mx-1"
            >
              年収の壁の記事
            </Link>
            もどうぞ。
          </p>
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            よくある質問
          </h2>
          <div className="space-y-4">
            {FAQ.map((f) => (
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

        <div className="mt-12 bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-6 text-center">
          <p className="font-bold text-gray-900 mb-2">
            資格と並行して、応募書類も準備しませんか
          </p>
          <p className="text-sm text-gray-600 mb-4">
            取った資格は履歴書の免許・資格欄にそのまま書けます。
          </p>
          <Link
            href="/resume"
            className="inline-flex items-center px-6 py-2.5 bg-gradient-to-b from-indigo-500 to-indigo-600 text-white font-semibold rounded-full text-sm shadow-sm"
          >
            履歴書かんたん作成へ →
          </Link>
        </div>
      </div>
    </div>
  );
}
