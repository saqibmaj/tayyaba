import type {Dimensions} from './sanity/types'

export function formatDimensions(value?: Dimensions): string | undefined {
  if (!value) return undefined
  if (value.displayOverride) return value.displayOverride
  const {width, height, depth, unit} = value
  if (width == null || height == null || !unit) return undefined
  return [width, height, depth].filter((part): part is number => part != null).join(' × ') + ` ${unit}`
}

export function collectionPath(slug: string) {
  if (slug === 'paintings') return '/paintings'
  if (slug === 'sketches' || slug === 'sketches-and-digital-art') return '/sketches'
  if (slug === 'videos') return '/videos'
  return `/collections/${slug}`
}
