const image = `{
  alt,
  crop,
  hotspot,
  asset->{_id, url, metadata{dimensions{width,height,aspectRatio}}}
}`

const artwork = `{
  _id,title,"slug":slug.current,primaryImage${image},medium,dimensions,year,description,displayOrder
}`

const video = `{
  _id,title,"slug":slug.current,description,poster${image},videoUrl,embedUrl,duration,year,displayOrder
}`
const collection = `{
  _id,title,"slug":slug.current,shortDescription,longerDescription,displayOrder,
  coverArtwork->${artwork},
  "artworks":coalesce((artworks[]->${artwork})[defined(_id)], []),
  "videos":coalesce((videos[]->)[defined(_id) && coalesce(published,true)]${video}, []),
  seo{metaTitle,metaDescription,socialImage${image},noIndex}
}`

export const settingsQuery = `*[_type == "siteSettings"][0]{siteTitle,artistName,logo${image},"faviconUrl":favicon.asset->url,defaultSeo{metaTitle,metaDescription,socialImage${image},noIndex},socialLinks,contactEmail,contactPhone,location,footerText,defaultSocialImage${image}}`
export const homeQuery = `*[_type == "homePage"][0]{heroHeading,heroRole,heroBody,exploreLinkLabel,seo{metaTitle,metaDescription,socialImage${image},noIndex}}`
export const collectionSlugsQuery = `*[_type == "collection" && defined(slug.current)].slug.current`
export const collectionBySlugQuery = `*[_type == "collection" && slug.current == $slug][0]${collection}`
export const artworksQuery = `*[_type == "artwork"]|order(displayOrder asc,title asc)${artwork}`
export const profileQuery = `*[_type == "artistProfile"][0]{pageHeading,portrait${image},biography,artistStatement,contactHeading,contactIntro,seo{metaTitle,metaDescription,socialImage${image},noIndex}}`
export const videosQuery = `*[_type == "video" && coalesce(published,true)]|order(displayOrder asc,title asc)${video}`
