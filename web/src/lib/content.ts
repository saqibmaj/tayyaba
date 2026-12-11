import {fetchPublished} from './sanity/client'
import {collectionsQuery, homeQuery, profileQuery, settingsQuery, videosQuery} from './sanity/queries'
import type {ArtistProfile, Collection, HomePage, SiteSettings, Video} from './sanity/types'

const fallbackSettings: SiteSettings = {artistName: 'Tayyaba Majeed', siteTitle: 'Tayyaba Majeed Art'}
export const getSettings = async () => (await fetchPublished<SiteSettings | null>(settingsQuery)) || fallbackSettings
export const getHome = () => fetchPublished<HomePage | null>(homeQuery)
export const getCollections = () => fetchPublished<Collection[]>(collectionsQuery)
export const getProfile = () => fetchPublished<ArtistProfile | null>(profileQuery)
export const getVideos = () => fetchPublished<Video[]>(videosQuery)
