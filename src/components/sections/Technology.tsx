import Link from 'next/link'
import { TECH_ITEMS } from '@/lib/data'
import styles from './Technology.module.css'

// SVG illustrations per tech item
function TechVisual01() {
  return (
    <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="300" cy="220" r="200" fill="rgba(29,111,214,0.06)"/>
      <circle cx="300" cy="220" r="140" fill="rgba(29,111,214,0.07)"/>
      <circle cx="300" cy="220" r="80"  fill="rgba(29,111,214,0.10)"/>
      <ellipse cx="300" cy="190" rx="64" ry="72" fill="rgba(29,111,214,0.35)"/>
      <rect x="236" y="250" width="128" height="90" rx="8" fill="rgba(29,111,214,0.30)"/>
      <rect x="196" y="264" width="44"  height="74" rx="6" fill="rgba(29,111,214,0.25)"/>
      <rect x="360" y="264" width="44"  height="74" rx="6" fill="rgba(29,111,214,0.25)"/>
      <line x1="236" y1="278" x2="364" y2="278" stroke="rgba(29,111,214,0.4)" strokeWidth="1.5"/>
      <line x1="236" y1="294" x2="364" y2="294" stroke="rgba(29,111,214,0.4)" strokeWidth="1.5"/>
      <line x1="236" y1="310" x2="364" y2="310" stroke="rgba(29,111,214,0.4)" strokeWidth="1.5"/>
      <path d="M300 162 L328 176 L328 204 Q328 224 300 234 Q272 224 272 204 L272 176 Z" fill="rgba(255,255,255,0.3)"/>
      <path d="M292 200 L298 206 L312 190" stroke="rgba(255,255,255,0.8)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function TechVisual02() {
  return (
    <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="300" cy="220" r="200" fill="rgba(29,111,214,0.04)"/>
      <ellipse cx="300" cy="330" rx="90" ry="20" fill="rgba(29,111,214,0.12)"/>
      <path d="M300 110 Q340 160 320 200 Q360 168 350 218 Q382 178 372 240 Q400 206 382 266 Q362 316 300 340 Q238 316 218 266 Q200 206 228 240 Q210 178 250 218 Q240 168 280 200 Q260 160 300 110Z" fill="rgba(29,111,214,0.22)"/>
      <path d="M300 158 Q322 190 310 214 Q330 194 324 224 Q344 202 334 244 Q316 280 300 290 Q284 280 266 244 Q256 202 276 224 Q270 194 290 214 Q278 190 300 158Z" fill="rgba(29,111,214,0.42)"/>
      <path d="M300 200 Q310 214 306 228 Q316 218 312 235 Q318 224 314 244 Q307 260 300 265 Q293 260 286 244 Q282 224 288 235 Q284 218 294 228 Q290 214 300 200Z" fill="rgba(255,255,255,0.45)"/>
      <rect x="364" y="148" width="92" height="40" rx="4" fill="rgba(29,111,214,0.2)"/>
      <text x="376" y="174" fontFamily="PorscheFont, Barlow Condensed, sans-serif" fontSize="22" fontWeight="700" fill="rgba(29,111,214,0.75)" letterSpacing="1">400℃</text>
    </svg>
  )
}

function TechVisual03() {
  return (
    <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="300" cy="220" r="190" fill="rgba(29,111,214,0.05)"/>
      <g opacity="0.28">
        {[175,175,175,202,202,229,229,229,256,256,283,283,283].map((cy, i) => {
          const cx = [260,300,340,280,320,260,300,340,280,320,260,300,340][i]
          return <ellipse key={i} cx={cx} cy={cy} rx="38" ry="19" fill="#1d6fd6"/>
        })}
      </g>
      <line x1="80"  y1="205" x2="210" y2="215" stroke="#60a5fa" strokeWidth="3.5" strokeDasharray="10 5" opacity="0.5"/>
      <line x1="80"  y1="222" x2="210" y2="226" stroke="#60a5fa" strokeWidth="2"   strokeDasharray="10 5" opacity="0.35"/>
      <line x1="80"  y1="238" x2="210" y2="235" stroke="#60a5fa" strokeWidth="2"   strokeDasharray="10 5" opacity="0.3"/>
      <rect x="342" y="308" width="144" height="50" rx="4" fill="rgba(29,111,214,0.22)"/>
      <text x="358" y="328" fontFamily="PorscheFont, Barlow Condensed, sans-serif" fontSize="11" fontWeight="700" fill="rgba(29,111,214,0.75)" letterSpacing="3">WORLD FIRST</text>
      <text x="358" y="348" fontFamily="PorscheFont, Barlow Condensed, sans-serif" fontSize="16" fontWeight="700" fill="rgba(29,111,214,0.9)"  letterSpacing="1">2000bar対応</text>
    </svg>
  )
}

const VISUALS = [TechVisual01, TechVisual02, TechVisual03]

export default function Technology() {
  return (
    <section id="technology" className={styles.section}>
      {/* Section header */}
      <div className={styles.head}>
        <div className={styles.headBg} aria-hidden="true">TECHNOLOGY</div>
        <h2 className={styles.headEn}>Technology</h2>
        <p className={styles.headJp}>ポルテの技術力・開発力</p>
      </div>

      {/* Tech rows */}
      {TECH_ITEMS.map((item, idx) => {
        const Visual = VISUALS[idx]
        return (
          <div key={item.num} className={`${styles.row} ${item.reversed ? styles.reverse : ''}`}>
            {/* Visual panel */}
            <div className={styles.visual} style={{ background: item.bgColor }}>
              <div className={styles.gridOverlay} />
              <Visual />
            </div>

            {/* Text panel */}
            <div className={`${styles.body} ${idx % 2 === 1 ? styles.bodyAlt : ''}`}>
              <div className={styles.numBg} aria-hidden="true">{item.num}</div>
              <span className={styles.numLabel}>{item.label}</span>
              <h3 className={styles.titleJa}>
                {item.titleJa.map((line, i) => (
                  <span key={i}>{line}{i < item.titleJa.length - 1 && <br />}</span>
                ))}
              </h3>
              <p className={styles.desc}>{item.desc}</p>
              <p className={styles.note}>{item.note}</p>
              <div className={styles.btnGroup}>
                {item.links.map((link) => (
                  <Link key={link.href} href={link.href} className={styles.btn}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}
