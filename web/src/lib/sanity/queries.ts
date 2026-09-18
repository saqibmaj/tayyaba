const image = `{
  alt,
  crop,
  hotspot,
  asset->{_id, url, metadata{dimensions{width,height,aspectRatio}}}
}`

const artwork = `{
  _id,title,"slug":slug.current,primaryImage${image},medium,dimensions,year,description,displayOrder
}`

export const settingsQuery = `*[_type == "siteSettings"][0]{siteTitle,artistName,logo${image},defaultSeo{metaTitle,metaDescription,socialImage${image},noIndex},socialLinks,contactEmail,contactPhone,location,footerText,defaultSocialImage${image}}`
export const homeQuery = `*[_type == "homePage"][0]{eyebrow,heroHeading,heroBody,heroArtwork->${artwork},exploreLinkLabel,featuredCollections[]->{_id,title,"slug":slug.current,shortDescription,collectionType,displayOrder,coverArtwork->${artwork},artworks[]->${artwork}},seo{metaTitle,metaDescription,socialImage${image},noIndex}}`
export const collectionsQuery = `*[_type == "collection"]|order(displayOrder asc,title asc){_id,title,"slug":slug.current,shortDescription,collectionType,displayOrder,coverArtwork->${artwork},artworks[]->${artwork},seo{metaTitle,metaDescription,socialImage${image},noIndex}}`
export const collectionBySlugQuery = `*[_type == "collection" && slug.current == $slug][0]{_id,title,"slug":slug.current,shortDescription,longerDescription,collectionType,displayOrder,coverArtwork->${artwork},artworks[]->${artwork},seo{metaTitle,metaDescription,socialImage${image},noIndex}}`
export const profileQuery = `*[_type == "artistProfile"][0]{pageHeading,portrait${image},biography,artistStatement,contactHeading,contactIntro,seo{metaTitle,metaDescription,socialImage${image},noIndex}}`
export const videosQuery = `*[_type == "video" && coalesce(published,true)]|order(displayOrder asc,title asc){_id,title,"slug":slug.current,description,poster${image},videoUrl,embedUrl,duration,year,displayOrder}`
