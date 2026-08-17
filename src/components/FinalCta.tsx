import { ctaImage } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { Button } from './ui/Button'
import { Reveal } from './ui/Reveal'

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={ctaImage}
        alt="Warm living room with soft evening light"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/78" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/25 to-ink/45" />

      <div className="mx-auto max-w-[1240px] px-5 py-24 text-center sm:px-8 sm:py-32 lg:py-40">
        <Reveal>
          <h2 className="display mx-auto max-w-[16ch] text-[2rem] leading-[1.06] text-white uppercase sm:text-[3rem] lg:text-[3.5rem]">
            Ready for your next stay?
          </h2>
          <Button
            variant="light"
            size="lg"
            className="mt-10 w-full sm:w-auto"
            onClick={() => scrollToId('book')}
          >
            Check Availability
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
