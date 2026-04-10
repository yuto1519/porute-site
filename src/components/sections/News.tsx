import Link from 'next/link'
import { NEWS_ITEMS } from '@/lib/data'
import styles from './News.module.css'

export default function News() {
  return (
    <section className={styles.section}>
      {/* Section header */}
      <div className={styles.head}>
        <div className={styles.label}>
          <div className={styles.labelLine} />
          <span>Technology Topics</span>
        </div>
        <h2 className={styles.titleEn}>Latest News</h2>
        <p className={styles.titleJp}>技術トピックス・メディア掲載</p>
      </div>

      {/* Cards */}
      <div className={styles.grid}>
        {NEWS_ITEMS.map((item) => (
          <Link key={item.href} href={item.href} className={styles.card} target="_blank" rel="noopener noreferrer">
            <div className={styles.cardImg}>
              {/* Placeholder SVG */}
              <svg width="80" height="60" viewBox="0 0 80 60" fill="none" aria-hidden="true">
                <rect x="8" y="8" width="64" height="44" rx="3" fill="#1d6fd6" opacity="0.7"/>
                <rect x="16" y="18" width="28" height="3" rx="1" fill="#fff"/>
                <rect x="16" y="25" width="40" height="2" rx="1" fill="rgba(255,255,255,0.5)"/>
                <rect x="16" y="31" width="34" height="2" rx="1" fill="rgba(255,255,255,0.5)"/>
              </svg>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.meta}>
                <span className={styles.date}>{item.date}</span>
                <span className={styles.tag}>{item.tag}</span>
              </div>
              <p className={styles.title}>{item.title}</p>
              <span className={styles.readMore}>続きを読む</span>
            </div>
          </Link>
        ))}
      </div>

      {/* More button */}
      <div className={styles.moreWrap}>
        <Link href="/news" className={styles.moreBtn}>View All News</Link>
      </div>
    </section>
  )
}
