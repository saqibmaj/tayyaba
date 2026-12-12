import type {Dimensions} from './sanity/types'

export function formatDimensions(value?: Dimensions): string | undefined {
  if (!value) return undefined
  if (value.displayOverride) return value.displayOverride
  const {width, height, depth, unit} = value
  if (width == null || height == null || !unit) return undefined
  return [width, height, depth].filter((part): part is number => part != null).join(' × ') + ` ${unit}`
}
