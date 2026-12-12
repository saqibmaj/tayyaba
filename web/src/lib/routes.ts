export const selectedWorksSlug = 'selected-works'
export const selectedWorksPath = `/${selectedWorksSlug}`

export const navigation = [
  {href: selectedWorksPath, label: 'Selected Works'},
  {href: '/about', label: 'About'},
]

export const legacyGallerySlugs = ['paintings', 'sketches', 'sketches-and-digital-art', 'videos']

export const galleryRedirects = [
  ...legacyGallerySlugs.map((slug) => `/${slug}`),
  ...[...legacyGallerySlugs, selectedWorksSlug].map((slug) => `/collections/${slug}`),
]
