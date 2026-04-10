'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SITE, NAV_LINKS } from '@/lib/data'
import styles from './Header.module.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const close = useCallback(() => setOpen(false), [])

  // ルート変遷で閉じる
  useEffect(() => { close() }, [pathname, close])

  // ドロワー開放中はbodyスクロールをロック
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Escキーで閉じる
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  return (
    <header>
      <nav className={styles.nav}>
        {/* Logo */}
        <Link href="/" className={styles.logo} onClick={close}>
          <span className={styles.brand}>{SITE.nameEn}</span>
          <span className={styles.tagline}>{SITE.tagline} — {SITE.name}</span>
        </Link>

        {/* PC メニュー */}
        <ul className={styles.menu}>
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <span className={styles.menuEn}>{item.en}</span>
                <span className={styles.menuJp}>{item.jp}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* PC 右ボタン群 */}
        <div className={styles.right}>
          <Link
            href={SITE.shop}
            className={styles.shopBtn}
            target="_blank"
            rel="noopener noreferrer"
          >
            Net Shop
          </Link>
          <Link href="/contact" className={styles.contactBtn}>
            お問い合わせ
          </Link>
        </div>

        {/* ハンバーガーボタン（モバイル） */}
        <button
          className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={open}
          aria-controls="mobile-drawer"
        >
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
        </button>
      </nav>

      {/* オーバーレイ */}
      <div
        className={`${styles.overlay} ${open ? styles.overlayOpen : ''}`}
        onClick={close}
        aria-hidden="true"
      />

      {/* モバイルドロワー */}
      <div
        id="mobile-drawer"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="ナビゲーション"
      >
        {/* ドロワー上部 */}
        <div className={styles.drawerHead}>
          <span className={styles.drawerBrand}>{SITE.nameEn}</span>
          <button className={styles.closeBtn} onClick={close} aria-label="閉じる">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <line x1="3" y1="3" x2="17" y2="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              <line x1="17" y1="3" x2="3"  y2="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* ナビリンク */}
        <ul className={styles.drawerMenu}>
          {NAV_LINKS.map((item, i) => (
            <li
              key={item.href}
              className={styles.drawerItem}
              style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}
            >
              <Link href={item.href} className={styles.drawerLink} onClick={close}>
                <span className={styles.drawerEn}>{item.en}</span>
                <span className={styles.drawerJp}>{item.jp}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* ドロワー下部アクション */}
        <div className={styles.drawerFooter}>
          <Link
            href={SITE.shop}
            className={styles.drawerShop}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            Net Shop →
          </Link>
          <Link href="/contact" className={styles.drawerContact} onClick={close}>
            お問い合わせ
          </Link>
          <a href={`tel:${SITE.tel}`} className={styles.drawerTel}>
            {SITE.tel}
            <small>{SITE.hours}</small>
          </a>
        </div>
      </div>
    </header>
  )
}
