// 資格ガイド(/shikaku と /shikaku/<slug>)のデータ
// 受験料・試験方式は主催団体の公式ページで確認した内容で、確認した時点を CHECKED_AT に書く。
// 職種の年収は job tag(厚生労働省 職業情報提供サイト)の「賃金(年収)」= 令和7年賃金構造基本統計調査を加工した数字で、
// その職業で働く人全体の平均。資格を持っている人だけの年収でも、未経験の入口の年収でもない。
// 求人賃金は同じく job tag の「求人賃金(月額)」= 令和7年度のハローワーク求人の平均。

import type { Category } from "./categories";

export const CHECKED_AT = "2026年12月10日";

export type Use = "proof" | "range" | "rate" | "allowance";

export const USES: Record<Use, { label: string; icon: string; desc: string }> =
  {
    proof: {
      label: "応募の証明型",
      icon: "📝",
      desc: "未経験でも「基礎は身についている」と書類や面接で示せる",
    },
    range: {
      label: "仕事の幅型",
      icon: "🧰",
      desc: "任される業務が増え、担当できる案件や部署が広がる",
    },
    rate: {
      label: "単価・役割型",
      icon: "📈",
      desc: "時給・単価の交渉や、リーダー・SVなど役割が上がるときの材料になる",
    },
    allowance: {
      label: "手当型",
      icon: "💴",
      desc: "会社によっては資格手当や合格の報奨金が出る(制度は会社ごとに違う)",
    },
  };

export type Job = {
  name: string;
  id: number;
  income: number; // 年収(万円)
  age: number;
  monthlyOffer: number; // 求人賃金(月額・万円)
  ratio: number; // 有効求人倍率
};

// job tag の職業(年収・年齢=令和7年賃金構造基本統計調査を加工、求人賃金・有効求人倍率=令和7年度)
export const JOBS = {
  callOperator: {
    name: "コールセンターオペレーター",
    id: 64,
    income: 407,
    age: 43.6,
    monthlyOffer: 23.7,
    ratio: 0.83,
  },
  helpdesk: {
    name: "ヘルプデスク(IT)",
    id: 320,
    income: 609.8,
    age: 42.2,
    monthlyOffer: 29,
    ratio: 1.36,
  },
  uketsuke: {
    name: "受付事務",
    id: 427,
    income: 353.5,
    age: 42.8,
    monthlyOffer: 22.2,
    ratio: 0.96,
  },
  hisho: {
    name: "秘書",
    id: 426,
    income: 591.6,
    age: 45.7,
    monthlyOffer: 26.7,
    ratio: 0.65,
  },
  ippanJimu: {
    name: "一般事務",
    id: 428,
    income: 541.4,
    age: 44.6,
    monthlyOffer: 21.6,
    ratio: 0.29,
  },
  dataNyuryoku: {
    name: "データ入力",
    id: 429,
    income: 428.8,
    age: 43.4,
    monthlyOffer: 23.3,
    ratio: 0.19,
  },
  keiriJimu: {
    name: "経理事務",
    id: 430,
    income: 512.2,
    age: 44,
    monthlyOffer: 25.2,
    ratio: 0.55,
  },
  eigyoJimu: {
    name: "営業事務",
    id: 431,
    income: 525.1,
    age: 43.3,
    monthlyOffer: 23.8,
    ratio: 1.31,
  },
  webMarketing: {
    name: "Webマーケティング(ネット広告・販売促進)",
    id: 240,
    income: 736.8,
    age: 43,
    monthlyOffer: 27.3,
    ratio: 0.47,
  },
  netShop: {
    name: "ネット通販の運営",
    id: 239,
    income: 528.7,
    age: 44,
    monthlyOffer: 24.5,
    ratio: 0.72,
  },
  koho: {
    name: "広報・PR担当",
    id: 444,
    income: 525.2,
    age: 44.9,
    monthlyOffer: 23.7,
    ratio: 1.14,
  },
  webDesigner: {
    name: "Webデザイナー(Web制作会社)",
    id: 326,
    income: 539.6,
    age: 39.1,
    monthlyOffer: 28.2,
    ratio: 0.11,
  },
} satisfies Record<string, Job>;

export const jobUrl = (id: number) =>
  `https://shigoto.mhlw.go.jp/User/Occupation/Detail/${id}`;

// 職種(当サイトのカテゴリ)ごとに、年収の目安として見る job tag の職業
export const CATEGORY_JOBS: Record<Category, Job[]> = {
  callcenter: [JOBS.callOperator, JOBS.uketsuke, JOBS.helpdesk],
  sns: [JOBS.netShop, JOBS.koho, JOBS.webDesigner, JOBS.webMarketing],
  secretary: [JOBS.dataNyuryoku, JOBS.keiriJimu, JOBS.ippanJimu, JOBS.hisho],
};

export type Level = {
  name: string;
  fee: string; // 表示用(税込)
  feeYen?: number; // 比較・並べ替え用(税込、無料は0)
  pass?: string;
};

export type Cert = {
  slug: string;
  name: string;
  shortName: string;
  org: string;
  kind: string; // 国家試験 / 民間検定 / ベンダー認定 など
  categories: Category[];
  lead: string;
  needed: string; // 仕事に必須かどうかの正直な答え
  canDo: string[];
  exam: {
    format: string;
    when: string;
    who: string;
    study?: string;
    validity?: string;
  };
  levels: Level[];
  firstLevel: string; // 最初に受けるならどれか
  uses: Use[];
  useNote: string;
  jobs: Job[];
  articles: { href: string; label: string }[];
  tips: string[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

const JITSUMU_PRICE_PDF =
  "https://jitsumu-ginou-kentei.jp/assets/files/articles/3077/files30776b09281f048fd.pdf";

export const CERTS: Cert[] = [
  {
    slug: "denwa-outai-kentei",
    name: "電話応対技能検定(もしもし検定)",
    shortName: "電話応対技能検定",
    org: "公益財団法人 日本ICTテレコムユーザー協会(2026年7月に日本電信電話ユーザ協会から名称変更)",
    kind: "民間検定",
    categories: ["callcenter"],
    lead: "電話でのビジネスコミュニケーションの基本を問う検定です。4級は自宅のパソコン(IBT)でも受けられ、3級からは筆記に加えて3分間の電話応対の実技があります。",
    needed:
      "必須ではありません。コールセンターは未経験歓迎の求人が多く、入社後の研修で応対を身につけるのが一般的です。",
    canDo: [
      "未経験でも「電話応対の基本を学んでいる」と履歴書の資格欄で示せる",
      "敬語・クッション言葉・聞き取りの型を体系的に復習でき、研修の理解が早くなる",
      "3級以上は実技があるため、声の出し方や話す速さを第三者に評価してもらえる",
    ],
    exam: {
      format:
        "4級は筆記(マークシートか自宅のパソコンで受けるIBT)。3級以上は筆記+電話応対の実技(3分)",
      when: "4級マークシート・3級は奇数月、4級IBTは偶数月の第1〜第3水曜日を含む15日間、2級は4・6・10・12月、1級は2・8月(筆記は第1水曜日)",
      who: "4級・3級は誰でも。2級は3級合格者、1級は2級合格者",
      study:
        "公式の学習時間の目安はなし。3級・2級・1級は検定講習(各15時間以上、4級合格者が3級を受ける場合は7時間以上)の受講が必須",
    },
    levels: [
      {
        name: "4級",
        fee: "2,200円",
        feeYen: 2200,
        pass: "89%(第152回・2026年10月)",
      },
      {
        name: "3級",
        fee: "5,500円+検定講習料(実施機関ごとに異なる)",
        feeYen: 5500,
        pass: "79%(第106回・2026年9月)",
      },
      {
        name: "2級",
        fee: "6,600円+検定講習料",
        feeYen: 6600,
        pass: "36%(第70回・2026年10月)",
      },
      {
        name: "1級",
        fee: "7,700円+検定講習料",
        feeYen: 7700,
        pass: "70%(第36回・2026年8月)",
      },
    ],
    firstLevel: "4級(2,200円、自宅のパソコンで受けられるIBTあり)",
    uses: ["proof", "rate"],
    useNote:
      "持っているだけで時給が上がる資格ではありませんが、未経験の応募では「電話応対を自分で学んでいる」ことを示す材料になります。2級・1級は実技を含む上位級で、リーダーや新人の指導役を目指すときのアピールになります。",
    jobs: [JOBS.callOperator, JOBS.uketsuke],
    articles: [
      {
        href: "/blog/callcenter/callcenter-keigo-phrase",
        label:
          "コールセンターの言葉づかい入門。クッション言葉と言い換えフレーズ20選",
      },
      {
        href: "/blog/callcenter/callcenter-denwa-kowai",
        label:
          "「電話対応が怖い」は克服できる。未経験者の不安をなくす7つの考え方",
      },
      {
        href: "/blog/callcenter/callcenter-tensyoku-guide",
        label: "未経験からコールセンターへ転職するには?完全ガイド",
      },
    ],
    tips: [
      "まずは4級(筆記のみ)で、電話応対の用語と基本の流れを押さえる",
      "3級からは実技があるので、自分の応対を録音して、話す速さと語尾をチェックする",
      "講習が必須の級は、申し込み前に実施機関(地域の協会支部など)の講習日程と講習料を確認する",
    ],
    faq: [
      {
        q: "もしもし検定は独学で受けられますか?",
        a: "4級は講習なしで受けられます。3級以上は検定講習の受講が受検の条件になっているため、完全な独学では受けられません。",
      },
      {
        q: "4級は自宅で受けられますか?",
        a: "受けられます。2025年6月からIBT(自宅のパソコンで受ける方式)が始まりました。スマートフォンでは受けられません。",
      },
      {
        q: "コールセンターの採用で有利になりますか?",
        a: "必須ではないため、合否を大きく左右するものではありません。ただ未経験の応募では、電話応対を自分で学んでいる姿勢を示す材料になります。",
      },
    ],
    sources: [
      {
        label: "日本ICTテレコムユーザー協会「電話応対技能検定(もしもし検定)」",
        url: "https://www.jtua.or.jp/education/moshimoshi/",
      },
      {
        label: "同「もしもし検定 受検者データ」",
        url: "https://www.jtua.or.jp/education/moshimoshi/candidate-data/",
      },
      {
        label: "同「4級IBT」",
        url: "https://www.jtua.or.jp/education/moshimoshi/ibt/",
      },
    ],
  },
  {
    slug: "contact-center-kentei",
    name: "コンタクトセンター検定試験(コン検)",
    shortName: "コンタクトセンター検定",
    org: "一般社団法人 日本コンタクトセンター教育検定協会",
    kind: "民間検定",
    categories: ["callcenter"],
    lead: "コールセンター・コンタクトセンターの仕事に特化した検定です。未経験向けのエントリーから、オペレーター、スーパーバイザー、管理職向けのプロフェッショナルまで段階があります。",
    needed:
      "必須ではありません。オペレーターとして働くのに資格は要りませんが、SVや管理職を目指すときに知識を体系的に証明できる数少ない検定です。",
    canDo: [
      "エントリーで、応対の基本・センターの仕組み・個人情報の扱いなど入社前の基礎知識を整理できる",
      "オペレーター・スーパーバイザー資格で、KPIや品質管理など現場で使う知識を体系的に証明できる",
      "SVへの昇格や、別のセンターへの転職で経験を客観的に示す材料になる",
    ],
    exam: {
      format:
        "エントリー・オペレーター・スーパーバイザーは全国の会場で受けるCBT。プロフェッショナルは会場でのペーパー試験(選択+記述)",
      when: "CBTの資格は全国の会場で随時。プロフェッショナルは年1回程度",
      who: "受験資格なし。業務経験は目安で、経験が足りなくても受けられる",
      study: "公式の学習時間の目安はなし",
    },
    levels: [
      {
        name: "エントリー",
        fee: "3,850円(受験日が2027年1月以降は4,290円)",
        feeYen: 3850,
        pass: "66%(2025年)",
      },
      {
        name: "オペレーター",
        fee: "7,700円(同8,470円)",
        feeYen: 7700,
        pass: "56%(2025年)",
      },
      {
        name: "スーパーバイザー",
        fee: "8,800円(同9,680円)",
        feeYen: 8800,
        pass: "71%(2025年)",
      },
      {
        name: "プロフェッショナル(2科目)",
        fee: "各18,480円+認定審査手数料",
        feeYen: 18480,
        pass: "33%(2025年、プロ資格全体)",
      },
    ],
    firstLevel: "エントリー(未経験向け、CBTで随時)",
    uses: ["proof", "rate"],
    useNote:
      "未経験の段階ではエントリーが応募の証明に、経験を積んだあとはオペレーター・スーパーバイザー資格が昇格や転職の材料になります。コールセンターオペレーターの平均年収は407万円(job tag)で、SVやセンター運営に進むほど役割と収入が上がりやすい職種です。",
    jobs: [JOBS.callOperator, JOBS.helpdesk],
    articles: [
      {
        href: "/blog/callcenter/callcenter-kpi-kiso",
        label: "コールセンターの評価指標(KPI)入門",
      },
      {
        href: "/blog/callcenter/callcenter-career-path",
        label: "コールセンターで身につく5つのスキルと、その先のキャリアパス",
      },
      {
        href: "/blog/callcenter/callcenter-kenshu-sugoshikata",
        label: "コールセンターの研修では何をする?",
      },
    ],
    tips: [
      "未経験ならエントリーから。研修で習う内容の予習にもなる",
      "受験料は2027年1月の受験分から上がるので、年内に受けるか日程で比べる",
      "現場で働きながらオペレーター資格を受けると、KPIや品質管理の用語が実感をもって覚えられる",
    ],
    faq: [
      {
        q: "コン検は日本コールセンター協会(CCAJ)の資格ですか?",
        a: "いいえ。主催は一般社団法人 日本コンタクトセンター教育検定協会です。",
      },
      {
        q: "経験がなくてもスーパーバイザー資格を受けられますか?",
        a: "受けられます。資格ごとに示されている業務経験は目安で、受験資格ではありません。",
      },
      {
        q: "受験料はいつ変わりますか?",
        a: "受験日が2027年1月1日以降の分から新しい受験料になります。2026年中に申し込んでも、受験日が2027年以降なら新しい金額です。",
      },
    ],
    sources: [
      {
        label:
          "日本コンタクトセンター教育検定協会「コンタクトセンター検定試験とは」",
        url: "https://www.conken.org/about/",
      },
      {
        label: "同「受験料改定のお知らせ」",
        url: "https://www.conken.org/information/news/pricerevision.html",
      },
      {
        label: "同「よくある質問(試験)」",
        url: "https://www.conken.org/faq/exam/",
      },
    ],
  },
  {
    slug: "service-setsugu-kentei",
    name: "サービス接遇検定",
    shortName: "サービス接遇検定",
    org: "公益財団法人 実務技能検定協会",
    kind: "民間検定",
    categories: ["callcenter"],
    lead: "お客さまへの対応の考え方と、言葉づかい・態度などの接遇の技能を問う検定です。秘書検定と同じ協会が実施していて、2級・3級は会場のパソコンで受けるCBTで随時受けられます。",
    needed:
      "必須ではありません。コールセンター・受付・接客など、お客さま対応の仕事全般で基礎を示す資格として使われます。",
    canDo: [
      "お客さまの立場に立った対応の考え方を、言葉で説明できるようになる",
      "クレーム対応で求められる言い回しや態度の基本を整理できる",
      "接客や販売の経験を、コールセンターや受付の仕事に生かせることを示しやすい",
    ],
    exam: {
      format:
        "2・3級は選択式+記述式(会場のペーパー試験か、会場のパソコンで受けるCBT)。準1級は面接、1級は記述式+面接",
      when: "ペーパー試験は6月・11月(2月は2・3級の団体受験のみ)。2・3級のCBTは随時",
      who: "受験案内に制限の記載なし(申し込み前に公式で確認)",
      study: "公式の学習時間の目安はなし",
    },
    levels: [
      {
        name: "3級",
        fee: "3,800円(CBTは3,600円、2027年4月から3,800円)",
        feeYen: 3600,
        pass: "81.5%(第67回・2026年6月)",
      },
      {
        name: "2級",
        fee: "5,200円(CBTは4,900円、2027年4月から5,200円)",
        feeYen: 4900,
        pass: "74.1%(第67回・2026年6月)",
      },
      {
        name: "準1級",
        fee: "5,900円",
        feeYen: 5900,
        pass: "83.5%(第67回・2026年6月)",
      },
      {
        name: "1級",
        fee: "7,800円",
        feeYen: 7800,
        pass: "44.2%(第67回・2026年6月)",
      },
    ],
    firstLevel: "3級か2級(CBTなら日程を選んで随時受けられる)",
    uses: ["proof", "range"],
    useNote:
      "接客・販売など対面の仕事の経験を、電話やチャットのお客さま対応にも生かせると示しやすい資格です。手当の対象になることは多くありませんが、受付事務やカスタマーサポートなど応募先の幅を広げる材料になります。",
    jobs: [JOBS.callOperator, JOBS.uketsuke],
    articles: [
      {
        href: "/blog/callcenter/callcenter-claim-taio",
        label:
          "クレーム対応が怖くて踏み出せない人へ。落ち着いて対処する5つのコツ",
      },
      {
        href: "/blog/callcenter/callcenter-shibodoki",
        label: "コールセンターの志望動機の書き方と例文",
      },
      {
        href: "/blog/callcenter/callcenter-shokumu-keirekisho",
        label:
          "コールセンター転職の職務経歴書。未経験・異業種からでも書ける実例つき",
      },
    ],
    tips: [
      "2・3級は記述式もあるので、模範解答の言い回しを声に出して覚える",
      "CBTは2027年4月の受験分から値上げになるので、受けるなら日程を比べて決める",
      "接客や販売の経験がある人は、過去の場面を思い出しながら解くと理解しやすい",
    ],
    faq: [
      {
        q: "秘書検定とどちらを先に取るべきですか?",
        a: "コールセンターや受付などお客さま対応の仕事を目指すならサービス接遇検定、事務やオンライン秘書を目指すなら秘書検定が目的に合います。",
      },
      {
        q: "個人で2月に受けられますか?",
        a: "2月のペーパー試験は2・3級の団体受験のみで、個人は受けられません。個人で受けるなら6月・11月のペーパー試験か、随時のCBTになります。",
      },
    ],
    sources: [
      {
        label: "実務技能検定協会「サービス接遇検定」",
        url: "https://jitsumu-ginou-kentei.jp/SV/",
      },
      {
        label: "同「サービス接遇検定 実施結果」",
        url: "https://jitsumu-ginou-kentei.jp/SV/totalize",
      },
      { label: "同「CBT受験料改定のお知らせ」", url: JITSUMU_PRICE_PDF },
    ],
  },
  {
    slug: "hisho-kentei",
    name: "秘書検定(秘書技能検定試験)",
    shortName: "秘書検定",
    org: "公益財団法人 実務技能検定協会",
    kind: "民間検定(文部科学省後援)",
    categories: ["secretary", "callcenter"],
    lead: "ビジネスマナー、言葉づかい、仕事の進め方など、事務職の基本を問う検定です。名前は「秘書」ですが、内容は社会人の基礎そのもので、オンライン秘書や事務職、コールセンターでも役立ちます。",
    needed:
      "必須ではありません。オンライン秘書の求人や案件で応募条件になることはまれですが、ビジネスマナーの基礎を示す資格として知名度があります。",
    canDo: [
      "敬語・電話・来客応対・文書の基本を体系的に身につけられる",
      "上司やクライアントの意図を先回りして動く「秘書的な考え方」を学べる",
      "未経験から事務・秘書職に応募するとき、基礎ができていることを示せる",
    ],
    exam: {
      format:
        "2・3級・準1級は選択式+記述式(会場のペーパー試験。2・3級は会場のパソコンで受けるCBTも)。1級は記述式。1級・準1級は筆記合格後に面接",
      when: "ペーパー試験は年3回(6月・11月・2月。2月は2・3級のみ)。2・3級のCBTは随時。次回のペーパー試験は2027年2月7日(申込は2027年1月12日まで)",
      who: "制限なし(誰でも受験できる)",
      study: "公式の学習時間の目安はなし",
    },
    levels: [
      {
        name: "3級",
        fee: "3,800円(CBTは3,600円、2027年4月から3,800円)",
        feeYen: 3600,
        pass: "74.8%(第139回・2026年6月)",
      },
      {
        name: "2級",
        fee: "5,200円(CBTは4,900円、2027年4月から5,200円)",
        feeYen: 4900,
        pass: "56.3%(第139回・2026年6月)",
      },
      {
        name: "準1級",
        fee: "6,500円",
        feeYen: 6500,
        pass: "42.3%(第139回・2026年6月)",
      },
      {
        name: "1級",
        fee: "7,800円",
        feeYen: 7800,
        pass: "31.4%(第139回・2026年6月)",
      },
    ],
    firstLevel:
      "2級(社会人なら3級を飛ばして2級からが一般的。併願なら2・3級9,000円)",
    uses: ["proof", "range"],
    useNote:
      "資格手当が付くことは多くありませんが、事務職・秘書職への応募で基礎があることを示せます。job tagでは秘書の平均年収は591.6万円、一般事務は541.4万円で、未経験で入るときの求人の月給は秘書26.7万円・一般事務21.6万円です。",
    jobs: [JOBS.hisho, JOBS.ippanJimu, JOBS.uketsuke],
    articles: [
      {
        href: "/blog/secretary/online-hisho-shigoto-naiyo",
        label: "オンライン秘書の仕事内容とは?1日の流れと求められるスキル",
      },
      {
        href: "/blog/secretary/secretary-mail-daiko",
        label: "オンライン秘書のメール代行術。社外に出せる文章の書き方",
      },
      {
        href: "/blog/secretary/secretary-senko-taisaku",
        label: "オンライン秘書の採用選考はここを見られる",
      },
    ],
    tips: [
      "社会人経験があるなら2級から。不安なら2・3級の併願(9,000円)で受ける",
      "記述式は敬語の書き換えが出やすいので、手で書いて覚える",
      "CBTなら日程を自分で選べて、合否も当日わかる",
    ],
    faq: [
      {
        q: "オンライン秘書になるのに秘書検定は必要ですか?",
        a: "必要ありません。オンライン秘書は業務委託の案件が多く、選考ではタイピングや文章課題、ツールの経験が見られます。秘書検定は基礎を示す補助の材料と考えてください。",
      },
      {
        q: "何級から受ければいいですか?",
        a: "社会人として働いた経験があれば2級からが一般的です。準1級からは面接があります。",
      },
      {
        q: "パソコンで受けられますか?",
        a: "2・3級は全国のテストセンターのパソコンで受けるCBTがあり、随時受験できます。自宅で受ける方式ではありません。",
      },
    ],
    sources: [
      {
        label: "実務技能検定協会「秘書検定 受験案内」",
        url: "https://jitsumu-ginou-kentei.jp/HS/guide",
      },
      {
        label: "同「秘書検定 実施結果」",
        url: "https://jitsumu-ginou-kentei.jp/HS/totalize",
      },
      {
        label: "同「秘書検定 CBT」",
        url: "https://jitsumu-ginou-kentei.jp/HS/cbt",
      },
      { label: "同「CBT受験料改定のお知らせ」", url: JITSUMU_PRICE_PDF },
    ],
  },
  {
    slug: "mos-excel",
    name: "MOS(マイクロソフト オフィス スペシャリスト)Excel",
    shortName: "MOS Excel",
    org: "Microsoft(日本での試験運営は株式会社オデッセイコミュニケーションズ)",
    kind: "ベンダー資格",
    categories: ["secretary"],
    lead: "WordやExcelなどのMicrosoft Officeを使えることを証明する資格です。オンライン秘書や事務の仕事では表計算が欠かせないため、まずExcelの一般レベルを取る人が多い資格です。",
    needed:
      "必須ではありません。ただ事務・オンライン秘書ではExcelの操作がほぼ必ず求められるため、スキルを客観的に示す手段として使いやすい資格です。",
    canDo: [
      "関数・表・グラフなど、事務の仕事でよく使うExcel操作を一通り身につけられる",
      "「Excelができます」を、資格名で具体的に伝えられる",
      "経理サポートやデータ集計など、任せてもらえる業務の幅が広がる",
    ],
    exam: {
      format: "会場のパソコンで受けるCBT(50分)。結果は終了直後にわかる",
      when: "ほぼ毎日実施の随時試験(毎月の全国一斉試験は2026年12月13日の回で終了)",
      who: "制限なし(未成年は保護者の同意が必要)",
      study: "公式の学習時間の目安はなし",
      validity:
        "合格科目に5年の有効期間の表示があるが、期限後も資格そのものは無効にならない",
    },
    levels: [
      {
        name: "Excel(一般レベル・365)",
        fee: "12,980円(学割価格9,680円)",
        feeYen: 12980,
        pass: "公表なし",
      },
      {
        name: "Excel(上級レベル・365)",
        fee: "12,980円(学割価格9,680円)",
        feeYen: 12980,
        pass: "公表なし",
      },
    ],
    firstLevel: "Excelの一般レベル(365)",
    uses: ["proof", "range"],
    useNote:
      "受験料は今回の11資格の中で高めですが、事務の実務に直結するため、応募書類での説得力があります。経理事務の平均年収は512.2万円、データ入力は428.8万円(job tag)で、Excelを使った集計や経理サポートまで任されるほど仕事の幅が広がります。",
    jobs: [JOBS.dataNyuryoku, JOBS.keiriJimu, JOBS.ippanJimu],
    articles: [
      {
        href: "/blog/secretary/secretary-tool-guide",
        label: "オンライン秘書の必須ツール7選",
      },
      {
        href: "/blog/secretary/secretary-keiri-support",
        label: "オンライン秘書の経理サポート入門",
      },
      {
        href: "/blog/secretary/online-hisho-anken",
        label: "オンライン秘書の求人・案件の探し方",
      },
    ],
    tips: [
      "最初はExcelの一般レベル。WordよりExcelのほうが事務の仕事で求められる場面が多い",
      "試験はパソコンで実際に操作する形式なので、本番と同じ形式の模擬試験で操作に慣れる",
      "全国一斉試験は2026年12月で終わるので、今後は会場の随時試験の空きを探して申し込む",
    ],
    faq: [
      {
        q: "Googleスプレッドシートを使う職場でも役立ちますか?",
        a: "関数や表の考え方はほぼ共通なので役立ちます。オンライン秘書の現場ではスプレッドシートもよく使うので、合わせて触っておくと安心です。",
      },
      {
        q: "365と2019のどちらを受ければいいですか?",
        a: "これから受けるなら、職場で使われることが多い365を選ぶのが自然です。",
      },
      { q: "合格率は?", a: "公式には公表されていません。" },
    ],
    sources: [
      {
        label: "オデッセイコミュニケーションズ「MOS 受験料」",
        url: "https://mos.odyssey-com.co.jp/exam/examfee.html",
      },
      {
        label: "同「MOS 365 試験の概要」",
        url: "https://mos.odyssey-com.co.jp/outline/mos365.html",
      },
      {
        label: "同「全国一斉試験の終了について」",
        url: "https://mos.odyssey-com.co.jp/news/2026/0818.html",
      },
      {
        label: "同「よくある質問」",
        url: "https://mos.odyssey-com.co.jp/faq/detail1.html",
      },
    ],
  },
  {
    slug: "boki-3kyu",
    name: "日商簿記検定 3級",
    shortName: "日商簿記3級",
    org: "日本商工会議所・各地商工会議所",
    kind: "公的資格(商工会議所の検定)",
    categories: ["secretary"],
    lead: "お金の流れを帳簿に記録するルール(簿記)の基礎を問う検定です。オンライン秘書で経理サポート(請求書・経費精算・入金確認)まで任されたい人に向いています。",
    needed:
      "必須ではありません。ただ経理まわりの作業を任されるオンライン秘書や経理事務では、仕訳の基本を知っていると作業の正確さと信頼が上がります。",
    canDo: [
      "仕訳・帳簿・決算の基本がわかり、会計ソフトの入力補助で迷いにくくなる",
      "請求書・経費精算・入金確認の意味を、お金の流れとして理解できる",
      "経理サポートの案件や経理事務の求人に応募するときの材料になる",
    ],
    exam: {
      format:
        "会場でのペーパー試験(統一試験)か、会場のパソコンで受けるネット試験。3級は60分・3題以内、70%以上で合格",
      when: "統一試験は年3回(2026年度は6月14日・11月15日・2027年2月28日)。ネット試験は随時(統一試験の前後に休止期間あり)",
      who: "制限なし(どの級からでも受験できる)",
      study: "公式の学習時間の目安はなし",
    },
    levels: [
      {
        name: "3級",
        fee: "3,300円",
        feeYen: 3300,
        pass: "統一試験33.8%(第173回・2026年6月)、ネット試験40.8%(2025年度)",
      },
      {
        name: "2級",
        fee: "5,500円",
        feeYen: 5500,
        pass: "統一試験15.1%(第173回・2026年6月)、ネット試験32.9%(2025年度)",
      },
    ],
    firstLevel: "3級(ネット試験なら日程を選んで受けられる)",
    uses: ["range", "rate", "allowance"],
    useNote:
      "経理まわりの作業を任されるようになると、オンライン秘書としての単価や契約時間が上がりやすくなります。会社員の場合は、簿記2級以上に資格手当を出す会社もあります(制度は会社ごとに違います)。経理事務の平均年収は512.2万円(job tag)です。",
    jobs: [JOBS.keiriJimu, JOBS.ippanJimu, JOBS.hisho],
    articles: [
      {
        href: "/blog/secretary/secretary-keiri-support",
        label: "オンライン秘書の経理サポート入門",
      },
      {
        href: "/blog/secretary/secretary-kakutei-shinkoku-2026",
        label: "2026年分の確定申告は12月の前倒しでラクになる",
      },
      {
        href: "/blog/secretary/secretary-ryokin-kimekata",
        label: "オンライン秘書の料金の決め方",
      },
    ],
    tips: [
      "受験料が3,300円と安く、ネット試験なら随時受けられるので、経理に関わるなら最初の一歩に向いている",
      "2027年4月以降は3級の配点が変わる(第1問45点・第2問25点・第3問30点)。合格基準の70点以上は同じ",
      "仕訳の問題は量をこなすのが近道。実際の請求書や領収書を思い浮かべながら解くと覚えやすい",
    ],
    faq: [
      {
        q: "3級を取れば経理の仕事ができますか?",
        a: "基本の理解には十分役立ちますが、税務の判断や決算は税理士・経理担当者の領域です。オンライン秘書としては、仕訳がわかったうえで作業を正確にこなすことが強みになります。",
      },
      {
        q: "ネット試験と統一試験の違いは?",
        a: "内容と合格基準は同じで、受験料も同額です。ネット試験は会場のパソコンで随時受けられ、統一試験は年3回の会場でのペーパー試験です。",
      },
    ],
    sources: [
      {
        label: "日本商工会議所「簿記検定」",
        url: "https://www.kentei.ne.jp/bookkeeping",
      },
      {
        label: "同「受験者データ」",
        url: "https://www.kentei.ne.jp/bookkeeping/candidate-data",
      },
      {
        label: "同「試験日程(2026年度)」",
        url: "https://www.kentei.ne.jp/calendar_2026",
      },
      {
        label: "同「3級の出題区分・配点の変更」",
        url: "https://www.kentei.ne.jp/51504",
      },
    ],
  },
  {
    slug: "it-passport",
    name: "ITパスポート試験(iパス)",
    shortName: "ITパスポート",
    org: "独立行政法人 情報処理推進機構(IPA)",
    kind: "国家試験",
    categories: ["secretary"],
    lead: "ITの基礎知識(セキュリティ、ネットワーク、業務の進め方など)を問う国家試験です。在宅でクライアントの情報やアカウントを扱うオンライン秘書にとって、情報管理の基本を示せる資格です。",
    needed:
      "必須ではありません。ただ在宅の仕事はクライアントの機密情報を扱うことが多く、セキュリティの基礎を示せる国家資格として使いやすい資格です。",
    canDo: [
      "パスワード管理・情報漏えい対策など、在宅ワークで必要なセキュリティの基礎を体系的に学べる",
      "クラウドツールやネットワークの仕組みを理解し、ツールの設定や運用を任されやすくなる",
      "国家試験なので、資格名だけで内容が伝わりやすい",
    ],
    exam: {
      format: "全国の会場で受けるCBT(120分)",
      when: "年間を通じて随時。ただし2026年12月28日から2027年1月下旬まで休止予定(年内に申し込んだ人は12月27日までに受験)",
      who: "制限なし",
      study: "公式の学習時間の目安はなし",
    },
    levels: [
      {
        name: "ITパスポート(級なし)",
        fee: "7,500円",
        feeYen: 7500,
        pass: "48.6%(令和7年度)",
      },
    ],
    firstLevel: "ITパスポート(区分は1つで級はなし)",
    uses: ["proof", "range"],
    useNote:
      "手当より、ITまわりの仕事を任されやすくなる効果が中心です。job tagではヘルプデスク(IT)の平均年収が609.8万円、求人倍率1.36倍と事務系より高く、ITの基礎を足がかりにサポート職へ広げる道もあります。",
    jobs: [JOBS.ippanJimu, JOBS.helpdesk, JOBS.dataNyuryoku],
    articles: [
      {
        href: "/blog/secretary/secretary-joho-security",
        label:
          "オンライン秘書の情報管理術。クライアントに信頼される7つのセキュリティ習慣",
      },
      {
        href: "/blog/secretary/secretary-tool-guide",
        label: "オンライン秘書の必須ツール7選",
      },
      {
        href: "/blog/secretary/secretary-2027-1gatsu-debut",
        label: "2027年1月のオンライン秘書デビューに間に合わせる準備",
      },
    ],
    tips: [
      "年末年始は試験が休止するので、年内に受けるなら12月27日までの枠を早めに押さえる",
      "セキュリティの分野は在宅ワークの実務にそのまま使えるので、重点的に学ぶ",
      "IPAが公開している過去問題で、出題の形式と時間配分に慣れる",
    ],
    faq: [
      {
        q: "パソコンが苦手でも合格できますか?",
        a: "試験は知識を問う選択式で、パソコン操作の速さは問われません。合格率は令和7年度で48.6%です。",
      },
      {
        q: "オンライン秘書の選考で評価されますか?",
        a: "必須ではありませんが、情報管理を任せられる人かどうかを判断する材料になります。",
      },
    ],
    sources: [
      {
        label: "IPA「ITパスポート試験 試験概要」",
        url: "https://www3.jitec.ipa.go.jp/JitesCbt/html/examination/exam_summary.html",
      },
      {
        label: "同「統計情報」",
        url: "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/statistics.html",
      },
      {
        label: "同「2027年1月の試験実施予定」",
        url: "https://www.ipa.go.jp/shiken/2026/cbt-202701-yotei.html",
      },
    ],
  },
  {
    slug: "sns-expert-kentei",
    name: "SNSエキスパート検定",
    shortName: "SNSエキスパート検定",
    org: "一般社団法人 SNSエキスパート協会",
    kind: "民間検定",
    categories: ["sns"],
    lead: "企業のSNS活用に必要な知識(運用の計画、炎上対策、効果測定など)を学ぶ検定です。講座と試験がセットになっていて、オンラインで受けられます。",
    needed:
      "必須ではありません。SNS運用代行は実績(運用したアカウントやポートフォリオ)で選ばれることが多く、資格は知識の裏付けとして補助的に使います。",
    canDo: [
      "企業アカウントの運用計画・ガイドライン・炎上対策の基本を体系的に学べる",
      "提案書やプロフィールに書ける、SNS運用に特化した資格名が手に入る",
      "炎上対策など、クライアントが不安に思う部分を説明できるようになる",
    ],
    exam: {
      format:
        "オンライン。初級は講座のあとに30分・30問の選択式(正答率90%以上で合格)。上級は2日間の講義+記述式5問+課題",
      when: "初級はオンデマンド版を常時受講でき、購入後30日以内に試験を受ける(ライブ版は日程あり)。上級は年数回の日程",
      who: "講座の受講が受験の条件(試験だけの申し込みは不可)",
      study: "公式の学習時間の目安はなし(初級のライブ講座は約135分)",
      validity: "初級・上級とも有効期限なし",
    },
    levels: [
      {
        name: "初級",
        fee: "11,000円(講座・テキスト・検定料込み)",
        feeYen: 11000,
        pass: "公表なし",
      },
      {
        name: "上級",
        fee: "110,000円(講座・検定料込み)",
        feeYen: 110000,
        pass: "公表なし",
      },
    ],
    firstLevel: "初級(オンデマンド版なら好きなときに受講できる)",
    uses: ["proof", "rate"],
    useNote:
      "SNS運用代行は業務委託が中心で、資格で単価が決まることはありません。ただ実績が少ない時期には、提案文やプロフィールで知識の裏付けを示す材料になります。会社員として近い職業では、ネット通販の運営が528.7万円、広報・PR担当が525.2万円(job tag)です。",
    jobs: [JOBS.netShop, JOBS.koho, JOBS.webMarketing],
    articles: [
      {
        href: "/blog/sns/sns-unyodaiko-skill",
        label: "SNS運用代行に必要なスキルとは?単価を上げる3つの武器",
      },
      {
        href: "/blog/sns/sns-enjo-yobo",
        label: "SNS運用代行の炎上予防。投稿前チェックリスト7項目",
      },
      {
        href: "/blog/sns/sns-portfolio-tsukurikata",
        label: "SNS運用代行のポートフォリオの作り方",
      },
    ],
    tips: [
      "上級は110,000円と高額なので、まず初級で内容が仕事に合うか確かめる",
      "試験だけの再受験はできず、落ちたら講座から申し込み直しになる。講義のメモを取りながら受ける",
      "資格と合わせて、練習アカウントやポートフォリオで実績を見せられるようにする",
    ],
    faq: [
      {
        q: "資格があればSNS運用代行の案件を取れますか?",
        a: "資格だけで案件が決まることはほとんどありません。クライアントは運用の実績やポートフォリオを重視します。資格は提案時の知識の裏付けとして使いましょう。",
      },
      {
        q: "合格率は?",
        a: "公式には公表されていません。初級の合格基準は正答率90%以上です。",
      },
    ],
    sources: [
      {
        label: "SNSエキスパート協会「SNSエキスパート検定」",
        url: "https://www.snsexpert.jp/sns-expert/",
      },
      {
        label: "同「初級 申し込み」",
        url: "https://www.snsexpert.jp/sns-expert-elementary-apply/",
      },
      {
        label: "同「上級 申し込み」",
        url: "https://www.snsexpert.jp/sns-expert-advanced-apply/",
      },
      { label: "同「よくある質問」", url: "https://www.snsexpert.jp/faq/" },
    ],
  },
  {
    slug: "web-kaisekishi",
    name: "ウェブ解析士",
    shortName: "ウェブ解析士",
    org: "一般社団法人 ウェブ解析士協会(WACA)",
    kind: "民間資格",
    categories: ["sns"],
    lead: "Webサイトやデジタル広告のデータを読み解き、成果につなげる力を認定する資格です。SNSの数字を「報告するだけ」から「改善の提案」に変えたい人に向いています。",
    needed:
      "必須ではありません。月次レポートや改善提案の質を上げたい人、単価を上げたいSNS運用代行者が、分析の基礎を学ぶ目的で取ることが多い資格です。",
    canDo: [
      "アクセス解析の指標と、目標から逆算した数字の見方が身につく",
      "月次レポートで「なぜ数字が変わったか」「次に何をするか」を説明しやすくなる",
      "SNS運用だけでなく、Webサイトや広告まで含めた提案ができるようになる",
    ],
    exam: {
      format: "オンライン受験(4択60問・60分)。合否は終了直後にわかる",
      when: "回ごとの受験期間内なら好きなときに受験(直近は2026年12月9日〜23日、申込は締切済み)。2027年の日程は公式で確認",
      who: "条件なし(講座を受けずに試験だけ申し込むこともできる)",
      study: "ウェブ業界の経験者は15〜30時間、未経験者は40〜60時間(公式の目安)",
      validity:
        "資格を保つには毎年の年会費(正会員6,600円)と、毎年12月25日までのフォローアップテスト(無料)の合格が必要",
    },
    levels: [
      {
        name: "ウェブ解析士",
        fee: "17,600円(認定費用込み)。講座は任意で11,000円、公式テキスト4,400円",
        feeYen: 17600,
        pass: "公表なし(WACAの2026年10月分の発表では受験184人・合格168人)",
      },
      {
        name: "上級ウェブ解析士",
        fee: "88,000円(講座・受験料込み)",
        feeYen: 88000,
        pass: "公表なし",
      },
    ],
    firstLevel: "ウェブ解析士(講座なしで試験だけでも受けられる)",
    uses: ["range", "rate"],
    useNote:
      "数字を読んで改善を提案できると、SNS運用代行でも「投稿の作業者」から「運用の相談役」になり、単価を上げる交渉材料になります。job tagでは、Webマーケティング(ネット広告・販売促進)の平均年収が736.8万円です。ただし毎年の維持費がかかる点は取る前に確認しておきましょう。",
    jobs: [JOBS.webMarketing, JOBS.netShop, JOBS.koho],
    articles: [
      {
        href: "/blog/sns/sns-monthly-report",
        label: "SNS運用代行の月次レポートの作り方",
      },
      { href: "/blog/sns/sns-tanka-kosho", label: "SNS運用代行の値上げ交渉" },
      {
        href: "/blog/sns/sns-nenkan-furikaeri",
        label: "年間振り返りレポートで「来年もお願い」をもらう方法",
      },
    ],
    tips: [
      "取る前に、毎年の年会費とフォローアップテストで資格を保つ仕組みを確認する",
      "未経験なら公式の目安は40〜60時間。講座(任意)を使うと独学より整理しやすい",
      "学んだ指標を、自分の練習アカウントや担当アカウントの月次レポートで実際に使ってみる",
    ],
    faq: [
      {
        q: "SNS運用だけでも役立ちますか?",
        a: "SNSのインサイトの見方や、目標から逆算した数字の考え方は共通です。Webサイトや広告まで含めた提案ができるようになる点が強みです。",
      },
      {
        q: "資格を取ったあともお金がかかりますか?",
        a: "かかります。資格を保つには毎年の年会費と、毎年12月25日までのフォローアップテストの合格が必要です。",
      },
    ],
    sources: [
      {
        label: "ウェブ解析士協会「ウェブ解析士認定講座」",
        url: "https://www.waca.or.jp/course/wac/",
      },
      {
        label: "同「上級ウェブ解析士」",
        url: "https://www.waca.or.jp/course/swac/",
      },
      {
        label: "同「会員制度」",
        url: "https://www.waca.or.jp/association/system/",
      },
      {
        label:
          "WACAプレスリリース(2026年10月分の受験者・合格者数、2026年12月7日)",
        url: "https://digitalpr.jp/r/149095",
      },
    ],
  },
  {
    slug: "google-ads-ninte",
    name: "Google広告の認定資格",
    shortName: "Google広告認定資格",
    org: "Google(学習・受験はGoogleのスキルショップ)",
    kind: "ベンダー資格(無料)",
    categories: ["sns"],
    lead: "Google広告の知識を証明する、Google公式の認定資格です。検索広告・ディスプレイ広告・動画広告などの分野ごとにあり、基礎の認定は無料・オンラインで受けられます。",
    needed:
      "必須ではありません。SNS運用代行で広告運用まで任されたいとき、知識を無料で示せる手段として使えます。",
    canDo: [
      "検索・ディスプレイ・動画など、Google広告の仕組みを分野ごとに学べる",
      "無料で受けられ、合格すると認定を示すことができる",
      "SNS投稿の運用に加えて、広告まで含めた提案につなげられる",
    ],
    exam: {
      format:
        "スキルショップでのオンライン試験(75分、途中で一時停止できない)。80%以上で合格。不合格なら1日後から再受験できる",
      when: "随時",
      who: "条件なし(スキルショップのアカウントが必要。日本語で受験できる)",
      study: "公式の学習時間の目安はなし(スキルショップに無料の学習コースあり)",
      validity: "1年間。更新するには、その分野の試験にもう一度合格する",
    },
    levels: [
      {
        name: "基礎の認定資格(検索・ディスプレイ・動画など)",
        fee: "無料",
        feeYen: 0,
        pass: "公表なし",
      },
    ],
    firstLevel: "検索広告の認定資格(無料)",
    uses: ["range", "rate"],
    useNote:
      "SNS運用代行の基本業務は投稿ですが、広告運用まで対応できると、業務の範囲と単価を広げられます。無料で取れるので、費用をかけずに学ぶ順番の最初に向いています。有効期限が1年なので、取ったら毎年更新が必要です。",
    jobs: [JOBS.webMarketing, JOBS.netShop],
    articles: [
      {
        href: "/blog/sns/sns-unyodaiko-skill",
        label: "SNS運用代行に必要なスキルとは?単価を上げる3つの武器",
      },
      {
        href: "/blog/sns/sns-teianbun-kakikata",
        label: "SNS運用代行の提案文テンプレート",
      },
      {
        href: "/blog/sns/sns-blackfriday-junbi",
        label: "ブラックフライデーと年末商戦は10月に仕込む",
      },
    ],
    tips: [
      "スキルショップの無料コースで学んでから受験する",
      "試験は途中で止められないので、75分の時間を確保してから始める",
      "有効期限は1年。提案書やプロフィールに書くときは取得時期もあわせて管理する",
    ],
    faq: [
      {
        q: "本当に無料ですか?",
        a: "基礎の認定資格は無料です。別にプロフェッショナル認定(監督付き)の仕組みがあり、こちらは今後有料になる予定とGoogleのヘルプで案内されています。",
      },
      {
        q: "InstagramなどMetaの広告にも役立ちますか?",
        a: "広告の考え方(目的・ターゲット・効果測定)は共通する部分が多いです。ただしMeta広告の操作そのものは別に学ぶ必要があります。",
      },
    ],
    sources: [
      {
        label: "Google 広告ヘルプ「Google 広告の認定資格について」",
        url: "https://support.google.com/google-ads/answer/9702955?hl=ja",
      },
      {
        label: "スキルショップ ヘルプ「認定資格の変更について」",
        url: "https://support.google.com/skillshop/answer/14746215?hl=ja",
      },
    ],
  },
  {
    slug: "shikisai-kentei",
    name: "色彩検定",
    shortName: "色彩検定",
    org: "公益社団法人 色彩検定協会",
    kind: "民間検定(文部科学省後援)",
    categories: ["sns"],
    lead: "色の基礎知識と、配色の考え方を問う検定です。SNSの投稿画像やバナーを作るとき、「なんとなく」ではなく理由をもって色を選べるようになります。",
    needed:
      "必須ではありません。SNS運用代行で投稿画像の制作まで担当する人が、デザインの基礎を学ぶ目的で取ることがあります。",
    canDo: [
      "配色の基本ルールがわかり、投稿画像の見た目を安定させられる",
      "クライアントのブランドカラーに合う色の組み合わせを、理由をつけて提案できる",
      "UC級では、色の見え方が違う人にも伝わる配色(色のユニバーサルデザイン)を学べる",
    ],
    exam: {
      format:
        "公開会場での筆記試験(マークシート中心)。オンライン受験やCBTはなし",
      when: "年2回。夏期(6月)は3級・2級・UC級、冬期(11月)は全級。次回は2027年6月27日(申込は4月1日〜5月20日)",
      who: "制限なし(どの級からでも受検できる)",
      study: "公式の学習時間の目安はなし",
    },
    levels: [
      { name: "3級", fee: "7,000円", feeYen: 7000, pass: "75.7%(2025年度)" },
      { name: "2級", fee: "10,000円", feeYen: 10000, pass: "72.2%(2025年度)" },
      { name: "UC級", fee: "6,000円", feeYen: 6000, pass: "76.6%(2025年度)" },
      { name: "1級", fee: "15,000円", feeYen: 15000, pass: "58.6%(2025年度)" },
    ],
    firstLevel: "3級(次回は2027年6月27日)",
    uses: ["range"],
    useNote:
      "資格が収入に直接つながることは多くありませんが、投稿画像やバナーの制作まで任されると、SNS運用代行の業務範囲が広がります。job tagでは、Webデザイナー(Web制作会社)の平均年収は539.6万円です。",
    jobs: [JOBS.webDesigner, JOBS.koho],
    articles: [
      {
        href: "/blog/sns/sns-canva-design",
        label:
          "Canvaで作るSNS投稿画像のコツ。デザイン未経験でも「それっぽく」見せる5つのルール",
      },
      {
        href: "/blog/sns/sns-portfolio-tsukurikata",
        label: "SNS運用代行のポートフォリオの作り方",
      },
    ],
    tips: [
      "2026年の試験は終わっているので、次の2027年6月の3級に向けて春から準備する",
      "学んだ配色を、すぐにCanvaの投稿画像で試してみると定着しやすい",
      "実際の企業アカウントの投稿を見て、何色を何割使っているかを観察する",
    ],
    faq: [
      {
        q: "SNS運用代行に色彩検定は必要ですか?",
        a: "必要ではありません。画像制作まで担当するなら役立つ、という位置づけです。投稿の企画や数字の分析が中心なら、ほかの資格を優先しても構いません。",
      },
      {
        q: "オンラインで受けられますか?",
        a: "受けられません。公開会場での筆記試験です(5名以上の団体受検なら、学校や企業の会場で受けられる仕組みもあります)。",
      },
    ],
    sources: [
      {
        label: "色彩検定協会「検定概要・申込」",
        url: "https://www.aft.or.jp/exam-orders",
      },
      {
        label: "同「受検者データ」",
        url: "https://www.aft.or.jp/pages/feature/data",
      },
      { label: "同「団体受検」", url: "https://www.aft.or.jp/pages/group" },
    ],
  },
];

export const getCert = (slug: string) => CERTS.find((c) => c.slug === slug);

export const minFeeYen = (c: Cert) => {
  const fees = c.levels
    .map((l) => l.feeYen)
    .filter((f): f is number => typeof f === "number");
  return fees.length ? Math.min(...fees) : undefined;
};

// 業務委託(時給換算)の年収計算の例。統計ではなく単純な掛け算。
export const freelanceExamples = (rates: number[], hours: number[]) =>
  rates.map((rate) => ({
    rate,
    rows: hours.map((h) => ({ hours: h, yearly: rate * h * 12 })),
  }));
