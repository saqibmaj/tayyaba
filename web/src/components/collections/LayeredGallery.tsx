import {useMemo, useState} from 'preact/hooks'
import {imageUrl} from '../../lib/sanity/image'
import type {Artwork} from '../../lib/sanity/types'

interface Props { artworks: Artwork[]; collectionName: string }

export default function LayeredGallery({artworks, collectionName}: Props) {
  const items = useMemo(() => artworks.slice(0, 5), [artworks])
  const [active, setActive] = useState(0)
  if (!items.length) return <div class="gallery-empty" role="status">Artwork will appear here when this collection is published.</div>
  const move = (step: number) => setActive((current) => (current + step + items.length) % items.length)
  return (
    <div class="layered-gallery" aria-roledescription="carousel" aria-label={`${collectionName} artwork preview`}>
      <div class="layered-stage">
        {items.map((artwork, index) => {
          const delta = (index - active + items.length) % items.length
          const src = imageUrl(artwork.primaryImage, delta === 0 ? 1000 : 600)
          return (
            <button class={`layered-item position-${Math.min(delta, 4)}`} type="button" onClick={() => setActive(index)} aria-label={`Bring ${artwork.title} to the front`} aria-current={delta === 0 ? 'true' : undefined}>
              {src ? <img src={src} alt={artwork.primaryImage?.alt || artwork.title} loading="lazy" /> : <span>Image unavailable</span>}
            </button>
          )
        })}
      </div>
      <div class="gallery-controls">
        <button type="button" onClick={() => move(-1)} aria-label={`Previous artwork in ${collectionName}`}>←</button>
        <p aria-live="polite">{items[active]?.title} <span>{active + 1} / {items.length}</span></p>
        <button type="button" onClick={() => move(1)} aria-label={`Next artwork in ${collectionName}`}>→</button>
      </div>
    </div>
  )
}
