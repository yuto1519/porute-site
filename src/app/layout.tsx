import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'PORUTE — 現場の悩みを解決する縫製メーカー | 有限会社ポルテ',
  description:
    '高機能繊維（アラミド）を使った安全手袋・防護服のメーカー。特許取得済みの自動縫製技術・世界初のステンレス内蔵防護服。香川県さぬき市。',
  keywords: ['アラミド手袋', '防護服', '安全手袋', 'SUS-K', 'サスケ', 'GABA\'SP', '有限会社ポルテ'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
