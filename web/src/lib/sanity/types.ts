export interface SanityImageAsset { _ref?: string; _id?: string; url?: string; metadata?: {dimensions?: {width: number; height: number; aspectRatio: number}} }
export interface ImageWithAlt { asset?: SanityImageAsset; alt: string; crop?: Record<string, number>; hotspot?: Record<string, number> }
export interface Seo { metaTitle?: string; metaDescription?: string; socialImage?: ImageWithAlt; noIndex?: boolean }
export interface Dimensions { width?: number; height?: number; depth?: number; unit?: 'cm' | 'in'; displayOverride?: string }
export interface Artwork { _id: string; title: string; slug: string; primaryImage?: ImageWithAlt; medium?: string; dimensions?: Dimensions; year?: number; description?: string; displayOrder?: number }
export interface Collection { _id: string; title: string; slug: string; shortDescription?: string; longerDescription?: unknown[]; coverArtwork?: Artwork; artworks: Artwork[]; collectionType?: string; displayOrder?: number; seo?: Seo }
export interface SocialLink { platform: string; url: string; label?: string }
export interface SiteSettings { siteTitle?: string; artistName?: string; logo?: ImageWithAlt; defaultSeo?: Seo; socialLinks?: SocialLink[]; contactEmail?: string; contactPhone?: string; location?: string; footerText?: string; defaultSocialImage?: ImageWithAlt }
export interface HomePage { eyebrow?: string; heroHeading?: string; heroBody?: string; heroArtwork?: Artwork; exploreLinkLabel?: string; featuredCollections?: Collection[]; seo?: Seo }
export interface ArtistProfile { pageHeading?: string; portrait?: ImageWithAlt; biography?: unknown[]; artistStatement?: string; contactHeading?: string; contactIntro?: string; seo?: Seo }
export interface Video { _id: string; title: string; slug?: string; description?: string; poster?: ImageWithAlt; videoUrl?: string; embedUrl?: string; duration?: string; year?: number; displayOrder?: number }
