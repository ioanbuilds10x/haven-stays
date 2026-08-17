/** Header height, so anchored sections are not hidden behind the fixed bar. */
const HEADER_OFFSET = 84

export function scrollToId(id: string) {
  const node = document.getElementById(id)
  if (!node) return
  const top = node.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
  window.scrollTo({ top, behavior: 'smooth' })
}
