import {createImageUrlBuilder} from '@sanity/image-url'
import {sanity} from './client'
import type {ImageWithAlt} from './types'

const builder = sanity ? createImageUrlBuilder(sanity) : null

export function imageUrl(image: ImageWithAlt | undefined, width: number, quality = 88): string | undefined {
  if (!builder || !image?.asset) return image?.asset?.url
  return builder.image(image).width(width).fit('max').auto('format').quality(quality).url()
}

export function imageSrcSet(image: ImageWithAlt | undefined, widths = [480, 768, 1200, 1600]): string | undefined {
  const values = widths.flatMap((width) => {
    const url = imageUrl(image, width)
    return url ? [`${url} ${width}w`] : []
  })
  return values.length ? values.join(', ') : undefined
}

export function imageDimensions(image: ImageWithAlt | undefined) {
  return image?.asset?.metadata?.dimensions
}
