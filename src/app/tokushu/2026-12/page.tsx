import type { Metadata } from "next";
import Link from "next/link";
import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  CATEGORY_LABELS,
  type Category,
} from "@/lib/categories";

export const metadata: Metadata = {
  title: "【2026年12月】年末年始の準備特集",
  description:
    "コールセンター・SNS運用代行・オンライン秘書で働く人が12月にやっておきたいことを、時期別にまとめた特集。体調管理、年末年始のシフトと休業、請求と確定申告、年明けの転職準備まで。",
};

type FeatureLink = {
  category: Category;
  slug: string;
  title: string;
  isNew?: boolean;
  popular?: boolean;
};

type Phase = {
  label: string;
  title: string;
  desc: string;
  links: FeatureLink[];
};

const PHASES: Phase[] = [
  {
    label: "12月上旬",
    title: "まず体調とお金の段取りを整える",
    desc: "乾燥と風邪が重なる時期。喉の不調への備えと、年内に締めるお金まわり(請求・確定申告・制度の変更点)を先に確認しておきましょう。",
    links: [
      {
        category: "callcenter",
        slug: "callcenter-nodo-itai-yasumu",
        title: "喉が痛い・声が出ないときは休むべき?伝え方と使える制度",
        isNew: true,
      },
      {
        category: "callcenter",
        slug: "callcenter-koe-care",
        title: "喉と声のケア。1日話しても疲れない習慣7つ",
        popular: true,
      },
      {
        category: "callcenter",
        slug: "callcenter-nenmatsu-hanbouki",
        title: "11〜12月の入電ピークを落ち着いて乗り切る準備",
      },
      {
        category: "sns",
        slug: "sns-christmas-shikomi",
        title: "クリスマス・年末投稿の12月コンテンツカレンダー",
      },
      {
        category: "sns",
        slug: "sns-nenkan-furikaeri",
        title: "年間振り返りレポートで「来年もお願い」をもらう",
      },
      {
        category: "secretary",
        slug: "secretary-kakutei-shinkoku-2026",
        title: "2026年分の確定申告は12月の前倒しでラクになる",
      },
      {
        category: "secretary",
        slug: "secretary-invoice-2wari-3wari",
        title: "インボイスの2割特例は2026年分まで。年内に確認したいこと",
      },
      {
        category: "secretary",
        slug: "secretary-nenshu-kabe-178-2026",
        title: "「年収の壁」の見直し、業務委託で働く人が確認したいこと",
      },
    ],
  },
  {
    label: "12月中旬〜仕事納め",
    title: "年末年始の休み方と引き継ぎを決める",
    desc: "休業日・シフト・休み中の連絡体制は、12月中旬までに決めておくと慌てません。仕事納めの日にやることもここで確認できます。",
    links: [
      {
        category: "callcenter",
        slug: "callcenter-nenmatsu-tanki-baito",
        title: "年末年始の短期バイトの探し方。12月下旬からでも間に合う仕事",
        isNew: true,
      },
      {
        category: "callcenter",
        slug: "callcenter-nenmatsu-koe-denai",
        title: "年末年始に声が出ないとき。休む連絡の文例と病院の探し方",
        isNew: true,
      },
      {
        category: "secretary",
        slug: "secretary-nenmatsu-zaitaku-shigoto",
        title: "年末年始に在宅でできる仕事の探し方と副業トラブルの避け方",
        isNew: true,
      },
      {
        category: "callcenter",
        slug: "callcenter-nenmatsu-shift",
        title: "年末年始のシフト希望の出し方と交渉のコツ",
      },
      {
        category: "sns",
        slug: "sns-nenmatsu-aisatsu-kyugyo",
        title: "年末のあいさつ投稿・休業告知・コメント対応の段取りと文例",
        isNew: true,
      },
      {
        category: "sns",
        slug: "sns-google-business",
        title: "Googleマップの年末年始の営業時間も運用代行の仕事に",
      },
      {
        category: "secretary",
        slug: "secretary-shigoto-osame",
        title: "仕事納めチェックリスト。年内に終えたい請求・データ整理",
        isNew: true,
      },
      {
        category: "secretary",
        slug: "secretary-nenmatsu-kyugyo",
        title: "年末年始休業の段取り。稼働日・連絡・引き継ぎ",
      },
      {
        category: "secretary",
        slug: "secretary-oseibo-nengajo",
        title: "お歳暮と年賀状。年末あいさつのサポート術",
      },
    ],
  },
  {
    label: "年明け〜1月",
    title: "新しい年のスタートを準備する",
    desc: "冬のボーナス後の転職、新年の投稿、1月からの在宅デビュー。年が明けてから動き出す人も、準備は12月のうちに進められます。",
    links: [
      {
        category: "callcenter",
        slug: "callcenter-shigoto-hajime-tsurai",
        title: "仕事始めに行きたくないときの対処法",
        isNew: true,
      },
      {
        category: "sns",
        slug: "sns-fuyuyasumi-7days",
        title: "冬休みの7日間でSNS運用代行の準備をする学習プラン",
        isNew: true,
      },
      {
        category: "callcenter",
        slug: "callcenter-fuyu-bonus-tensyoku",
        title: "冬のボーナス後に転職するなら12月が準備のカギ",
      },
      {
        category: "callcenter",
        slug: "callcenter-yametai-yamekata",
        title: "辞めたいときの辞め方。雇用形態別の退職ルール",
      },
      {
        category: "sns",
        slug: "sns-shinnen-toko-shikomi",
        title: "新年の投稿と初売り告知は12月前半に仕込む",
      },
      {
        category: "secretary",
        slug: "secretary-2027-1gatsu-debut",
        title: "2027年1月のオンライン秘書デビューに間に合わせる準備",
      },
    ],
  },
];

const CHECKLIST: { category: Category; items: string[] }[] = [
  {
    category: "callcenter",
    items: [
      "休みの連絡先と有給休暇の残り日数を確認した",
      "年末年始のシフトと手当の条件を確認した",
      "喉の不調のときに業務を変えてもらえるか相談した",
    ],
  },
  {
    category: "sns",
    items: [
      "クライアントの年末年始の営業日を確認した",
      "休業告知と年末のあいさつ投稿の日を決めた",
      "休み中のコメント・DM対応の担当を決めた",
    ],
  },
  {
    category: "secretary",
    items: [
      "各クライアントの12月の締め日を確認した",
      "今年分の売上と経費の記録を埋めた",
      "1月最初の週にやることをメモした",
    ],
  },
];

function LinkRow({ link }: { link: FeatureLink }) {
  const colors = CATEGORY_COLORS[link.category];
  return (
    <li>
      <Link
        href={`/blog/${link.category}/${link.slug}`}
        className="group flex items-center gap-3 p-3 rounded-lg border border-gray-100 bg-gray-50 hover:border-indigo-300 hover:bg-indigo-50 transition-all"
      >
        <span className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 min-w-0">
          <span
            className={`self-start sm:self-auto flex-shrink-0 text-[11px] px-2 py-0.5 rounded border ${colors.bg} ${colors.text} ${colors.border}`}
          >
            {CATEGORY_ICONS[link.category]} {CATEGORY_LABELS[link.category]}
          </span>
          <span className="text-sm font-medium text-gray-800 group-hover:text-indigo-700 leading-snug">
            {link.isNew && (
              <span className="inline-block mr-1.5 text-[10px] font-bold text-white bg-rose-500 rounded px-1.5 py-0.5 align-middle">
                NEW
              </span>
            )}
            {link.popular && (
              <span className="inline-block mr-1.5 text-[10px] font-bold text-amber-800 bg-amber-100 rounded px-1.5 py-0.5 align-middle">
                よく読まれています
              </span>
            )}
            {link.title}
          </span>
        </span>
        <span className="ml-auto flex-shrink-0 text-indigo-400 group-hover:text-indigo-600">
          →
        </span>
      </Link>
    </li>
  );
}

export default function December2026FeaturePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-sky-600 text-white">
        <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
          <p className="text-sky-100 text-sm font-semibold mb-2">
            ❄️ 季節の特集
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
            【2026年12月】
            <br />
            年末年始の準備特集
          </h1>
          <p className="text-sky-50 leading-relaxed max-w-2xl">
            コールセンター・SNS運用代行・オンライン秘書で働く人が、12月のうちにやっておきたいことを時期別にまとめました。体調管理から、年末年始の休み方、お金まわり、年明けのスタートまで。気になる時期から読んでください。
          </p>
        </div>
      </section>

      {/* Phases */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <ol className="relative border-l-2 border-sky-200 ml-4 sm:ml-6 space-y-10">
          {PHASES.map((phase, i) => (
            <li key={phase.label} className="relative pl-8 sm:pl-10">
              <span className="absolute -left-[1.35rem] top-0 w-10 h-10 rounded-full bg-gradient-to-b from-indigo-500 to-sky-500 text-white text-sm font-bold flex items-center justify-center shadow">
                {i + 1}
              </span>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <p className="text-xs font-bold text-sky-700 mb-1">
                  {phase.label}
                </p>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {phase.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {phase.desc}
                </p>
                <ul className="space-y-2">
                  {phase.links.map((link) => (
                    <LinkRow key={link.slug} link={link} />
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        {/* Checklist */}
        <div className="mt-14">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            12月のチェックリスト
          </h2>
          <p className="text-sm text-gray-600 mb-5">
            職種ごとに、12月中に終えておきたいことを3つずつ。全部できていれば、年末年始は安心して迎えられます。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CHECKLIST.map((group) => {
              const colors = CATEGORY_COLORS[group.category];
              return (
                <div
                  key={group.category}
                  className="bg-white rounded-xl border border-gray-200 p-5"
                >
                  <h3 className={`font-bold mb-3 ${colors.text}`}>
                    {CATEGORY_ICONS[group.category]}{" "}
                    {CATEGORY_LABELS[group.category]}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2 text-sm text-gray-700 leading-relaxed"
                      >
                        <span className="text-sky-500" aria-hidden>
                          ☐
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            これから在宅ワークを始める方へ
          </h2>
          <p className="text-sm text-gray-600 mb-5">
            職種選びから最初の1ヶ月までを6ステップで整理したロードマップもあわせてどうぞ。
          </p>
          <Link
            href="/roadmap"
            className="inline-flex items-center px-6 py-2.5 bg-gradient-to-b from-indigo-500 to-indigo-600 text-white font-semibold rounded-full text-sm hover:from-indigo-600 hover:to-indigo-700 transition-all shadow-sm"
          >
            ロードマップを見る →
          </Link>
        </div>
      </section>
    </div>
  );
}
