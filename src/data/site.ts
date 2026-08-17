export type Property = {
  name: string
  kind: string
  guests: number
  bedrooms: number
  rate: number
  image: string
  alt: string
}

const photo = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const heroImage = photo('photo-1600607687939-ce8a6c25118c', 2400)
export const ctaImage = photo('photo-1554995207-c18c203602cb', 2000)

export const properties: Property[] = [
  {
    name: 'The Skyline Loft',
    kind: 'Downtown luxury apartment',
    guests: 2,
    bedrooms: 1,
    rate: 185,
    image: photo('photo-1502005229762-cf1b2da7c5d6'),
    alt: 'Bright open-plan loft with a steel staircase and tall windows',
  },
  {
    name: 'The Garden Retreat',
    kind: 'Modern spacious home',
    guests: 6,
    bedrooms: 3,
    rate: 265,
    image: photo('photo-1600607688969-a5bfcd646154'),
    alt: 'Modern timber-clad home opening onto a private lawn',
  },
]

export const benefits = [
  {
    title: 'Better direct rates',
    copy: 'Book without unnecessary marketplace fees.',
  },
  {
    title: 'Personal communication',
    copy: 'Speak directly with the people who own the home.',
  },
  {
    title: 'Simple booking',
    copy: 'Everything you need, in one place.',
  },
]

export const testimonials = [
  {
    quote: 'Everything felt effortless from booking to checkout.',
    author: 'Marisa K.',
  },
  {
    quote: 'Booking directly was simple and the communication was excellent.',
    author: 'Daniel R.',
  },
]
