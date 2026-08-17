import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { FeaturedStays } from './components/FeaturedStays'
import { WhyDirect } from './components/WhyDirect'
import { Reviews } from './components/Reviews'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedStays />
        <WhyDirect />
        <Reviews />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
