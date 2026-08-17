import { testimonials } from '../data/site'
import { Reveal } from './ui/Reveal'

export function Reviews() {
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          {testimonials.map((review, index) => (
            <Reveal key={review.author} delay={index * 110}>
              <figure className="rounded-2xl border border-line/80 bg-surface p-8 shadow-soft sm:p-10">
                <blockquote className="font-serif text-xl leading-[1.45] text-ink sm:text-[1.5rem]">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-7 text-sm text-muted">{review.author}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
