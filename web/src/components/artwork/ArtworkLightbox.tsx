import {useEffect, useRef, useState} from 'preact/hooks'
import {imageUrl} from '../../lib/sanity/image'
import {formatDimensions} from '../../lib/formatters'
import type {Artwork} from '../../lib/sanity/types'

interface Props { artworks: Artwork[] }

export default function ArtworkLightbox({artworks}: Props) {
  const [active, setActive] = useState<number | null>(null)
  const [details, setDetails] = useState(true)
  const dialog = useRef<HTMLDialogElement>(null)
  const origin = useRef<HTMLElement | null>(null)

  const close = () => dialog.current?.close()
  const move = (step: number) => setActive((current) => current == null ? 0 : (current + step + artworks.length) % artworks.length)

  useEffect(() => {
    const onOpen = (event: Event) => {
      const custom = event as CustomEvent<number>
      origin.current = document.activeElement as HTMLElement
      setActive(custom.detail)
      setDetails(true)
      dialog.current?.showModal()
    }
    document.addEventListener('open-artwork', onOpen)
    return () => document.removeEventListener('open-artwork', onOpen)
  }, [])

  useEffect(() => {
    const node = dialog.current
    if (!node) return
    const restore = () => { setActive(null); origin.current?.focus() }
    node.addEventListener('close', restore)
    return () => node.removeEventListener('close', restore)
  }, [])

  const artwork = active == null ? undefined : artworks[active]
  const src = imageUrl(artwork?.primaryImage, 2200, 92)
  const dimensions = formatDimensions(artwork?.dimensions)
  return (
    <dialog ref={dialog} class="lightbox" aria-labelledby="lightbox-title">
      <div class="lightbox-shell">
        <div class="lightbox-toolbar">
          <button type="button" onClick={() => setDetails((value) => !value)} aria-pressed={details}>Details</button>
          <button type="button" onClick={close} aria-label="Close enlarged artwork">Close ×</button>
        </div>
        {artwork && <>
          <div class="lightbox-art">{src ? <img src={src} alt={artwork.primaryImage?.alt || artwork.title} /> : <p>Image unavailable.</p>}</div>
          <div class={`lightbox-details ${details ? 'is-visible' : ''}`}>
            <h2 id="lightbox-title">{artwork.title}</h2>
            <dl>
              {artwork.medium && <><dt>Medium</dt><dd>{artwork.medium}</dd></>}
              {dimensions && <><dt>Dimensions</dt><dd>{dimensions}</dd></>}
              {artwork.year && <><dt>Year</dt><dd>{artwork.year}</dd></>}
            </dl>
          </div>
          {artworks.length > 1 && <div class="lightbox-nav">
            <button type="button" onClick={() => move(-1)} aria-label="Previous artwork">←</button>
            <span aria-live="polite">{(active ?? 0) + 1} / {artworks.length}</span>
            <button type="button" onClick={() => move(1)} aria-label="Next artwork">→</button>
          </div>}
        </>}
      </div>
    </dialog>
  )
}
