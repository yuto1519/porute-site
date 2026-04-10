import Link from 'next/link'
import { SITE } from '@/lib/data'
import styles from './CtaBanner.module.css'

export default function CtaBanner() {
  return (
    <div className={styles.cta}>
      <div className={styles.left}>
        <h2 className={styles.en}>Contact Us</h2>
        <p className={styles.jp}>製品のご相談・お見積もり・共同開発のご相談はお気軽にどうぞ</p>
      </div>
      <div className={styles.right}>
        <div className={styles.tel}>
          <a href={`tel:${SITE.tel.replace(/-/g, '')}`} className={styles.telNum}>{SITE.tel}</a>
          <span className={styles.telHours}>{SITE.hours}（FAX: {SITE.fax}）</span>
        </div>
        <Link href="/contact" className={styles.mailBtn}>
          メールで問い合わせ
        </Link>
      </div>
    </div>
  )
}
