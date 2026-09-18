import {safeFetch} from './sanity/client'
import {collectionsQuery, homeQuery, profileQuery, settingsQuery, videosQuery} from './sanity/queries'
import type {ArtistProfile, Collection, HomePage, SiteSettings, Video} from './sanity/types'

const fallbackSettings: SiteSettings = {artistName: 'Tayyaba Majeed', siteTitle: 'Tayyaba Majeed Art'}
export const getSettings = async () => (await safeFetch<SiteSettings | null>(settingsQuery, {}, null)) || fallbackSettings
export const getHome = () => safeFetch<HomePage | null>(homeQuery, {}, null)
export const getCollections = () => safeFetch<Collection[]>(collectionsQuery, {}, [])
export const getProfile = () => safeFetch<ArtistProfile | null>(profileQuery, {}, null)
export const getVideos = () => safeFetch<Video[]>(videosQuery, {}, [])
