import Link from 'next/link'
import { TOPBAR_LINKS } from '@/lib/data'
import styles from './TopBar.module.css'

export default function TopBar() {
  return (
    <div className={styles.topbar}>
      {TOPBAR_LINKS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={styles.link}
          {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {item.label}
        </Link>
      ))}
    </div>
  )
}
