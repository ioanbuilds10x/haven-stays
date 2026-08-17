import { properties, type Property } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { Reveal } from './ui/Reveal'

function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="group">
      <div className="overflow-hidden rounded-2xl bg-sand shadow-card transition-shadow duration-500 group-hover:shadow-lift">
        <img
          src={property.image}
          alt={property.alt}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04] sm:aspect-[3/2]"
        />
      </div>

      <div className="flex items-start justify-between gap-6 pt-6">
        <div>
          <h3 className="font-serif text-2xl leading-tight sm:text-[1.75rem]">{property.name}</h3>
          <p className="mt-2 text-sm text-muted">{property.kind}</p>
          <p className="mt-1 text-sm text-muted">
            {property.guests} guests · {property.bedrooms}{' '}
            {property.bedrooms === 1 ? 'bedroom' : 'bedrooms'}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-serif text-xl text-ink sm:text-2xl">${property.rate}</p>
          <p className="text-xs text-muted">per night</p>
        </div>
      </div>

      <button
        onClick={() => scrollToId('book')}
        className="mt-5 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-sm text-ink transition-colors duration-300 hover:border-ink"
      >
        View Property
        <svg viewBox="0 0 14 10" aria-hidden="true" className="h-2.5 w-3.5">
          <path d="M1 5h11M8.5 1.5L12 5l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
    </article>
  )
}

export function FeaturedStays() {
  return (
    <section id="stays" className="scroll-mt-24 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="max-w-xl">
          <p className="eyebrow mb-4">Our homes</p>
          <h2 className="display text-[2rem] leading-[1.08] sm:text-[2.75rem] lg:text-[3.25rem]">
            Find your stay.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-14 sm:mt-16 sm:gap-10 lg:grid-cols-2 lg:gap-12">
          {properties.map((property, index) => (
            <Reveal key={property.name} delay={index * 110}>
              <PropertyCard property={property} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
