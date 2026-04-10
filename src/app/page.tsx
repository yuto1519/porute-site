import Hero      from '@/components/sections/Hero'
import Technology from '@/components/sections/Technology'
import Stats      from '@/components/sections/Stats'
import News       from '@/components/sections/News'
import Message    from '@/components/sections/Message'
import Products   from '@/components/sections/Products'
import CtaBanner  from '@/components/sections/CtaBanner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Technology />
      <Stats />
      <News />
      <Message />
      <Products />
      <CtaBanner />
    </>
  )
}
