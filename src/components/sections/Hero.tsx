import Link from 'next/link'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background grid */}
      <div className={styles.bgGrid} />
      <div className={styles.bgFade} />

      {/* Decorative SVG (right side) */}
      <div className={styles.deco} aria-hidden="true">
        <svg viewBox="0 0 700 800" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="500" cy="300" r="320" stroke="rgba(29,111,214,0.12)" strokeWidth="1"/>
          <circle cx="500" cy="300" r="240" stroke="rgba(29,111,214,0.10)" strokeWidth="1"/>
          <circle cx="500" cy="300" r="160" stroke="rgba(29,111,214,0.08)" strokeWidth="1"/>
          <ellipse cx="480" cy="280" rx="100" ry="115" fill="rgba(29,111,214,0.18)"/>
          <rect x="378" y="385" width="204" height="150" rx="10" fill="rgba(29,111,214,0.15)"/>
          <rect x="320" y="400" width="62" height="130" rx="8" fill="rgba(29,111,214,0.12)"/>
          <rect x="578" y="400" width="62" height="130" rx="8" fill="rgba(29,111,214,0.12)"/>
          <circle cx="480" cy="270" r="44" fill="rgba(29,111,214,0.2)"/>
          <circle cx="480" cy="270" r="26" fill="rgba(10,30,53,0.8)"/>
          <line x1="378" y1="415" x2="582" y2="415" stroke="rgba(96,165,250,0.15)" strokeWidth="1"/>
          <line x1="378" y1="438" x2="582" y2="438" stroke="rgba(96,165,250,0.15)" strokeWidth="1"/>
          <line x1="378" y1="461" x2="582" y2="461" stroke="rgba(96,165,250,0.15)" strokeWidth="1"/>
          <line x1="378" y1="484" x2="582" y2="484" stroke="rgba(96,165,250,0.15)" strokeWidth="1"/>
          <line x1="378" y1="507" x2="582" y2="507" stroke="rgba(96,165,250,0.15)" strokeWidth="1"/>
          <rect x="355" y="560" width="180" height="36" fill="rgba(29,111,214,0.25)"/>
          <text x="375" y="582" fontFamily="PorscheFont, Barlow Condensed, sans-serif" fontSize="14" fontWeight="700" fill="rgba(255,255,255,0.5)" letterSpacing="3">SUS-K SERIES</text>
          <line x1="480" y1="60" x2="480" y2="760" stroke="rgba(29,111,214,0.06)" strokeWidth="1"/>
          <line x1="100" y1="300" x2="690" y2="300" stroke="rgba(29,111,214,0.06)" strokeWidth="1"/>
        </svg>
      </div>

      {/* Main content */}
      <div className={styles.content}>
        <div className={styles.tag}>
          <div className={styles.tagLine} />
          <span>Safety Wear Manufacturer — Est. 1990</span>
        </div>
        <h1 className={styles.copy}>
          現場の悩みを<br />
          解決する <span className={styles.accent}></span><br />
          <span className={styles.accent}>縫製メーカー</span>
        </h1>
        <p className={styles.catchJp}></p>
        <p className={styles.desc}>
          創業以来、高機能繊維（アラミド）を使った安全製品の開発に取り組んでまいりました。<br />
          医療廃棄物処理・農作業・工場・工事現場など、危険を伴う職場の安全を支えます。
        </p>
        <div className={styles.btns}>
          <Link href="/product" className={styles.btnMain}>製品を見る</Link>
          <Link href="/catalog" className={styles.btnSub}>カタログを見る</Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scroll} aria-hidden="true">
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}
