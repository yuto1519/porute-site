import Link from 'next/link'
import Image from 'next/image'
import { PRODUCTS, SITE } from '@/lib/data'
import styles from './Products.module.css'

export default function Products() {
  return (
    <section className={styles.section}>
      {/* Header */}
      <div className={styles.head}>
        <div className={styles.headBg} aria-hidden="true">PRODUCT</div>
        <h2 className={styles.headEn}>Product Lineup</h2>
        <p className={styles.headJp}>製品ラインナップ</p>
      </div>

      {/* Product strip */}
      <div className={styles.strip}>
        {PRODUCTS.map((product) => (
          <Link key={product.num} href={product.href} className={styles.item} target="_blank" rel="noopener noreferrer">

            {product.image ? (
              /* 画像フルカード */
              <Image
                src={product.image}
                alt={product.name.join(' ')}
                fill
                sizes="(max-width: 900px) 50vw, 20vw"
                className={styles.productImageFull}
              />
            ) : (
              /* SVGイラストカード（従来） */
              <>
                <div className={styles.itemBg} style={{ background: product.bg }} />
                <svg className={styles.itemDeco} viewBox="0 0 160 360" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <polygon points="160,0 80,0 0,360 80,360" fill="rgba(255,255,255,0.12)"/>
                </svg>
                <div className={styles.itemOverlay} />
                <div className={styles.itemContent}>
                  <span className={styles.itemNum}>{product.num}</span>
                  <span className={styles.itemName}>
                    {product.name.map((line, i) => (
                      <span key={i}>{line}{i < product.name.length - 1 && <br />}</span>
                    ))}
                  </span>
                  <div className={styles.divider} />
                  <div className={styles.iconWrap} aria-hidden="true">
                    <svg width="80" height="100" viewBox="0 0 80 100" fill="none" opacity="0.55">
                      <ellipse cx="40" cy="34" rx="22" ry="26" fill="rgba(255,255,255,0.6)"/>
                      <rect x="18" y="56" width="44" height="38" rx="4" fill="rgba(255,255,255,0.5)"/>
                      <rect x="2"  y="62" width="18" height="30" rx="3" fill="rgba(255,255,255,0.4)"/>
                      <rect x="60" y="62" width="18" height="30" rx="3" fill="rgba(255,255,255,0.4)"/>
                      <line x1="18" y1="68" x2="62" y2="68" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
                      <line x1="18" y1="76" x2="62" y2="76" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
                      <line x1="18" y1="84" x2="62" y2="84" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
                    </svg>
                  </div>
                  <span className={styles.itemArrow}>詳しく見る →</span>
                </div>
              </>
            )}

          </Link>
        ))}
      </div>

      {/* View all */}
      <div className={styles.more}>
        <Link href={SITE.shop} target="_blank" rel="noopener noreferrer">
          すべての製品を見る →
        </Link>
      </div>
    </section>
  )
}
