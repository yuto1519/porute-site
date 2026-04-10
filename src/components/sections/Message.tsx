import Link from 'next/link'
import { SITE } from '@/lib/data'
import styles from './Message.module.css'

export default function Message() {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        {/* Left: text */}
        <div className={styles.left}>
          <div className={styles.label}>
            <div className={styles.labelLine} />
            <span>Message</span>
          </div>
          <h2 className={styles.titleEn}>Why Porute</h2>
          <p className={styles.titleJp}>PORUTEからみなさまへ</p>
          <p className={styles.body}>
            弊社は創業以来、高機能繊維（アラミド）を使った安全な製品の開発に取り組んでまいりました。
            <br /><br />
            近年では、その技術を生かし、医療廃棄物処理現場・農作業・工場・工事現場といった危険を伴う職場の悩みを聞き、解決できるよう尽くしてまいりました。
            <br /><br />
            これからももっと多くの働く人たちの悩みを聞き、現場の安全を支えていきたいと考えております。
          </p>
          <Link href="/company" className={styles.moreBtn}>
            会社概要を見る
          </Link>
        </div>

        {/* Right: quote card */}
        <div className={styles.right}>
          <div className={styles.quote}>
            &ldquo;PROTECTING<br />THOSE WHO<br />WORK&rdquo;
          </div>
          <p className={styles.quoteJp}>働く人たちを守り続けること</p>
          <div className={styles.sig}>
            <span className={styles.sigName}>{SITE.name}</span>
            <span className={styles.sigRole}>{SITE.zip} {SITE.address}</span>
            <span className={styles.sigRole}>TEL: {SITE.tel} / FAX: {SITE.fax}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
