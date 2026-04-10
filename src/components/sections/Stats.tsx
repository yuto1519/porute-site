import { STATS } from '@/lib/data'
import styles from './Stats.module.css'

export default function Stats() {
  return (
    <div className={styles.grid}>
      {STATS.map((stat) => (
        <div key={stat.label} className={styles.card}>
          <div className={styles.numRow}>
            <span className={styles.num}>{stat.num}</span>
            {stat.unit && <span className={styles.unit}>{stat.unit}</span>}
          </div>
          <span className={styles.label}>{stat.label}</span>
          <span className={styles.desc}>{stat.desc}</span>
        </div>
      ))}
    </div>
  )
}
