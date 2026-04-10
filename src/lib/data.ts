// ===== SITE METADATA =====
export const SITE = {
  name:    '有限会社ポルテ',
  nameEn:  'PORUTE',
  tagline: '現場の悩みを解決する縫製メーカー',
  tel:     '0879-25-7800',
  fax:     '0879-25-7801',
  zip:     '〒769-2704',
  address: '香川県東かがわ市帰来1072-7',
  hours:   '平日 9:00〜18:00',
  shop:    'https://sus-k.jp',
} as const

// ===== NAV LINKS =====
export const NAV_LINKS = [
  { href: '/',           en: 'Home',       jp: 'ホーム' },
  { href: '#technology', en: 'Technology', jp: '技術' },
  { href: '/product',    en: 'Product',    jp: '製品' },
  { href: '/news',       en: 'News',       jp: '最新情報' },
  { href: '/develop',    en: 'Develop',    jp: '開発' },
  { href: '/company',    en: 'Company',    jp: '会社概要' },
] as const

export const TOPBAR_LINKS = [
  { href: '/hotel',   label: '宿泊・ホテル施設の方へ' },
  { href: '/catalog', label: 'カタログ・資料請求' },
  { href: '/shoplist',label: '正規販売店一覧' },
  { href: 'https://sus-k.jp', label: 'オンラインショップ' },
] as const

// ===== TECHNOLOGY =====
export type TechItem = {
  num: string
  label: string
  titleJa: string[]
  desc: string
  note: string
  links: { href: string; label: string }[]
  bgColor: string
  reversed: boolean
}

export const TECH_ITEMS: TechItem[] = [
  {
    num: '01',
    label: '01 — Pierce Proof Technology',
    titleJa: ['特許技術が生む、', 'オールカバー突き刺し防止'],
    desc: 'ポルテ独自の自動縫製技術による3D縫製で、指先から指又、手首とほぼ全体をカバー。今まで不可能とされていたオールカバー突き刺し防止手袋を実現しました。医療廃棄物処理・農作業など危険な現場で、刺さる恐怖からあなたを解放します。',
    note: '※ 特許取得済の自動縫製により安定したクオリティを実現。丸洗い可能。',
    links: [
      { href: '/patent_technology', label: '特許技術について →' },
      { href: '/productdevelopment', label: '製品開発ストーリー →' },
    ],
    bgColor: '#dce8f7',
    reversed: false,
  },
  {
    num: '02',
    label: '02 — Aramid Technology',
    titleJa: ['耐切創と耐炎のダブルパワーで', '危険から守るアラミド技術'],
    desc: 'アラミド繊維に携わって20年余り。技術と経験を活かしたポルテのアラミド製品は、裁断から縫製まであらゆる手法に対応。400℃までの優れた耐熱性・防炎性に加え、高い耐切創・耐摩耗性能で幅広い作業現場を支えます。',
    note: '※ 接炎しても延焼せず、溶接でも肌に付着しない安全設計。',
    links: [
      { href: '/finebubble', label: '技術詳細を見る →' },
      { href: '/product',    label: '製品ページへ →' },
    ],
    bgColor: '#e4eef8',
    reversed: true,
  },
  {
    num: '03',
    label: '03 — Stainless Guard Technology',
    titleJa: ['世界初、ステンレス素材が', 'あなたを守る最上級の防護'],
    desc: 'ウォータージェットの誤射による致命傷から守るために開発された、ステンレスを使用した鎧のような防護着。0.2mm厚のSUS304を採用し、2000barの超高圧水流にも対応。手袋製造技術を生かし、首元から足先まで守るSUS-K（サスケ）シリーズを展開します。',
    note: '※ 特許申請中。過去にウォータージェットの誤射による重大な事故が報告されています。',
    links: [
      { href: '/patent_technology', label: '特許技術について →' },
      { href: '/product',           label: '製品ページへ →' },
    ],
    bgColor: '#d4e4f5',
    reversed: false,
  },
]

// ===== STATS =====
export const STATS = [
  { num: '20',   unit: '年以上', label: 'アラミド繊維の製造実績',       desc: '高機能繊維の知見を積み重ね、数多くの現場課題を解決' },
  { num: '2000', unit: 'bar',   label: '超高圧ウォータージェット対応', desc: '業務レベルの超高圧水流からも作業者を強力にガード' },
  { num: '400',  unit: '℃',    label: 'アラミド耐熱性能',             desc: '炎熱・溶接など高温作業環境での安全を確保' },
  { num: '特許', unit: '',      label: '自動縫製技術・特許申請中',     desc: '独自の3D自動縫製技術で安定したクオリティを実現' },
] as const

// ===== NEWS =====
export type NewsItem = {
  href: string
  date: string
  tag: string
  title: string
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    href:  'https://www.porute.com/news/966',
    date:  '2025.06.16',
    tag:   'メディア掲載',
    title: '日経新聞に掲載していただきました',
  },
  {
    href:  'https://www.porute.com/news/961',
    date:  '2025.05.07',
    tag:   '新製品',
    title: "ステンレス内蔵ネックガード『サスケインナーネックガード』を発売開始",
  },
  {
    href:  'https://www.porute.com/news/928',
    date:  '2025.03.10',
    tag:   'メディア掲載',
    title: '四国新聞にステンレス内蔵長靴「サスケ長靴」が掲載されました',
  },
]

// ===== PRODUCTS =====
export type Product = {
  num:   string
  href:  string
  name:  string[]
  bg:    string
  image?: string   // /images/products/xxx.png
}

export const PRODUCTS: Product[] = [
  {
    num:   '01',
    href:  'https://gabasp-porute.shop-pro.jp/?mode=cate&csid=0&cbid=2179875',
    name:  ['ステンレス内蔵', '防護具'],
    bg:    'linear-gradient(160deg, #0d2a52 0%, #1a3a6e 50%, #0a1e35 100%)',
    image: '/images/products/sus-k.png',
  },
  {
    num:  '02',
    href: 'https://gabasp-porute.shop-pro.jp/?mode=cate&csid=0&cbid=2942846',
    name: ['耐針手袋', '防水インスリンガード'],
    bg:   'linear-gradient(160deg, #0a2a28 0%, #0d3d38 50%, #061e1c 100%)',
  },
  {
    num:  '03',
    href: 'https://gabasp-porute.shop-pro.jp/?mode=cate&csid=0&cbid=2071041',
    name: ["耐突刺手袋", "GABA'SP シリーズ"],
    bg:   'linear-gradient(160deg, #1e0a3c 0%, #2e1255 50%, #150826 100%)',
  },
  {
    num:  '04',
    href: 'https://gabasp-porute.shop-pro.jp/?mode=cate&csid=0&cbid=2071042',
    name: ['耐切創・耐熱', 'アラミドシリーズ'],
    bg:   'linear-gradient(160deg, #3a1010 0%, #521818 50%, #280a0a 100%)',
  },
  {
    num:  '05',
    href: 'https://gabasp-porute.shop-pro.jp/?pid=184478427',
    name: ['サスケレイズ', 'サスケ長靴'],
    bg:   'linear-gradient(160deg, #1e0e1e 0%, #2e1430 50%, #130a13 100%)',
  },
]

// ===== FOOTER LINKS =====
export const FOOTER_COLS = [
  {
    title: 'Company',
    links: [
      { href: '/company',         label: '会社概要' },
      { href: '/company/#point',  label: '製造のこだわり' },
      { href: '/company/#access', label: 'アクセス' },
    ],
  },
  {
    title: 'Technology',
    links: [
      { href: '#technology', label: '突き刺し防止' },
      { href: '#technology', label: '耐切創・耐熱' },
      { href: '#technology', label: 'ステンレス防護' },
      { href: '/develop',    label: '共同開発' },
    ],
  },
  {
    title: 'Product',
    links: [
      { href: '/product/sus-k',  label: 'SUS-Kシリーズ' },
      { href: '/product/pierce', label: '突き刺し防止手袋' },
      { href: '/product/aramid', label: 'アラミド手袋' },
      { href: '/catalog',        label: 'カタログ' },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '/contact',      label: 'お問い合わせ' },
      { href: 'https://sus-k.jp', label: 'ネットショップ' },
      { href: '/news',         label: '最新情報' },
      { href: '/sitemap',      label: 'サイトマップ' },
    ],
  },
] as const
