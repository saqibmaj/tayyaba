import {useMemo, useState} from 'preact/hooks'
import {imageUrl} from '../../lib/sanity/image'
import type {Artwork} from '../../lib/sanity/types'

interface Props { artworks: Artwork[]; collectionName: string }

export default function LayeredGallery({artworks, collectionName}: Props) {
  const items = useMemo(() => artworks.slice(0, 5), [artworks])
  const [active, setActive] = useState(0)
  if (!items.length) return <div class="gallery-empty" role="status">Artwork will appear here when this collection is published.</div>
  const hasMultipleItems = items.length > 1
  const move = (step: number) => setActive((current) => (current + step + items.length) % items.length)
  return (
    <div class="layered-gallery" role="group" aria-roledescription="carousel" aria-label={`${collectionName} artwork preview`}>
      <div class="layered-stage">
        {items.map((artwork, index) => {
          const delta = (index - active + items.length) % items.length
          const src = imageUrl(artwork.primaryImage, delta === 0 ? 1000 : 600)
          return (
            <button class={`layered-item position-${Math.min(delta, 4)}`} type="button" onClick={() => setActive(index)} aria-label={`Bring ${artwork.title} to the front`} aria-current={delta === 0 ? 'true' : undefined}>
              {src ? <img src={src} alt={artwork.primaryImage?.alt || artwork.title} loading={index === 0 ? 'eager' : 'lazy'} /> : <span>Image unavailable</span>}
            </button>
          )
        })}
      </div>
      <div class="gallery-controls">
        {hasMultipleItems && (
          <button type="button" onClick={() => move(-1)} aria-label={`Previous artwork in ${collectionName}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M14 8H2m0 0 4-4M2 8l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        )}
        <p class="gallery-caption" aria-live="polite">
          {items[active]?.title} {hasMultipleItems && <span>{active + 1} / {items.length}</span>}
        </p>
        {hasMultipleItems && (
          <button type="button" onClick={() => move(1)} aria-label={`Next artwork in ${collectionName}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 8h12m0 0-4-4m4 4-4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
