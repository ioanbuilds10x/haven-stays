import { heroImage } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { SearchBar } from './SearchBar'
import { Button } from './ui/Button'

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[660px] flex-col justify-end overflow-hidden lg:min-h-[94vh]">
      <img
        src={heroImage}
        alt="Warm modern living room in a luxury rental at golden hour"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      {/* Two scrims: one anchors the type on the left, one seats the booking bar */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/45 via-transparent to-ink/70" />

      <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-end px-5 pt-32 pb-10 sm:px-8 sm:pt-40 sm:pb-12">
        <div className="max-w-2xl">
          <h1 className="display text-[2.5rem] text-white uppercase sm:text-[3.75rem] lg:text-[4.5rem]">
            Your next stay
            <br />
            starts here.
          </h1>
          <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-white/85 sm:text-lg">
            Beautiful spaces. Simple direct booking.
          </p>
          <Button variant="light" size="lg" className="mt-9" onClick={() => scrollToId('book')}>
            Check Availability
          </Button>
        </div>
      </div>

      {/* Floating booking bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-5 pb-10 sm:px-8 sm:pb-14 lg:pb-16">
        <SearchBar />
      </div>
    </section>
  )
}
