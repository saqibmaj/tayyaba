import {selectedWorksSlug} from './routes'
import {fetchPublished} from './sanity/client'
import {artworksQuery, collectionBySlugQuery, homeQuery, profileQuery, settingsQuery, videosQuery} from './sanity/queries'
import type {ArtistProfile, Artwork, Collection, HomePage, SiteSettings, Video} from './sanity/types'

const fallbackSettings: SiteSettings = {artistName: 'Tayyaba Majeed', siteTitle: 'Tayyaba Majeed Art'}
export const getSettings = async () => (await fetchPublished<SiteSettings | null>(settingsQuery)) || fallbackSettings
export const getHome = () => fetchPublished<HomePage | null>(homeQuery)
export const getProfile = () => fetchPublished<ArtistProfile | null>(profileQuery)

export async function getSelectedWorks(): Promise<Collection> {
  const collection = await fetchPublished<Collection | null>(collectionBySlugQuery, {slug: selectedWorksSlug})
  if (collection) return collection

  // Keep published work visible while the collection document is being set up.
  const [artworks, videos] = await Promise.all([
    fetchPublished<Artwork[]>(artworksQuery),
    fetchPublished<Video[]>(videosQuery),
  ])
  return {_id: 'selectedWorks', title: 'Selected Works', slug: selectedWorksSlug, artworks, videos}
}
