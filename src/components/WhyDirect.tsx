import { benefits } from '../data/site'
import { Reveal } from './ui/Reveal'

export function WhyDirect() {
  return (
    <section id="about" className="scroll-mt-24 bg-sand/50 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Why book direct</p>
          <h2 className="display text-[2rem] leading-[1.08] sm:text-[2.75rem] lg:text-[3.25rem]">
            A better way to stay.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line/70 sm:mt-16 sm:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal
              key={benefit.title}
              delay={index * 110}
              className="bg-shell px-8 py-12 text-center sm:py-14"
            >
              <p className="font-serif text-[1.375rem] text-ink sm:text-2xl">{benefit.title}</p>
              <p className="mx-auto mt-4 max-w-[26ch] text-[0.9375rem] leading-relaxed text-muted">
                {benefit.copy}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
