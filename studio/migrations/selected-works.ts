import {readFile, mkdtemp, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join, resolve} from 'node:path'
import {getCliClient} from 'sanity/cli'

// From studio: npx sanity exec migrations/selected-works.ts --with-user-token
// Add "-- --apply" to write the changes.
const client = getCliClient({apiVersion: '2026-09-18'}).withConfig({useCdn: false, perspective: 'raw'})
const apply = process.argv.includes('--apply')
const hero = {
  heroHeading: 'Tayyaba Majeed',
  heroRole: 'Painter & Visual Artist',
  heroBody: 'Exploring the intersections of beauty, identity and belonging.',
}
const obsoleteHomeFields = ['eyebrow', 'heroArtwork', 'featuredCollections']
const contactEmail = 'tayymajeed@gmail.com'
const instagram = {
  _key: 'instagram',
  _type: 'socialLink',
  platform: 'Instagram',
  label: '@tayyaba.art',
  url: 'https://www.instagram.com/tayyaba.art/',
}
const collectionId = 'selectedWorks'
const homeId = 'homePage'
const settingsId = 'siteSettings'
const siteIds = [collectionId, homeId, settingsId].flatMap((id) => [id, `drafts.${id}`])

type SocialLink = {_key: string; platform?: string; url?: string}
type SiteDocument = {_id: string; _rev: string; socialLinks?: SocialLink[]}
type MediaDocument = {_id: string; _type: 'artwork' | 'video'; title: string}
const reference = (_ref: string) => ({_type: 'reference', _ref})
const mediaReference = ({_id}: MediaDocument) => ({...reference(_id), _key: _id})

async function migrate() {
  const [documents, media, conflictingCollection] = await Promise.all([
    client.fetch<SiteDocument[]>('*[_id in $ids]', {ids: siteIds}),
    client.withConfig({perspective: 'published'}).fetch<MediaDocument[]>(
      '*[_type in ["artwork", "video"]]|order(displayOrder asc,title asc,_id asc){_id,_type,title}',
    ),
    client.fetch<string | null>(
      '*[_type == "collection" && slug.current == "selected-works" && !(_id in $ids)][0]._id',
      {ids: siteIds},
    ),
  ])
  if (conflictingCollection) throw new Error(`Selected Works already uses document ${conflictingCollection}.`)
  const artworkRefs = media.filter(({_type}) => _type === 'artwork').map(mediaReference)
  const videoRefs = media.filter(({_type}) => _type === 'video').map(mediaReference)
  const existing = new Map(documents.map((document) => [document._id, document]))
  if (!existing.has(collectionId) && existing.has(`drafts.${collectionId}`)) {
    throw new Error('Review the existing Selected Works draft before seeding the published collection.')
  }

  console.log(`${existing.has(collectionId) ? 'Keep the existing collection' : 'Create Selected Works'} with ${artworkRefs.length} artwork and ${videoRefs.length} video documents in the source inventory.`)
  console.log(`Update home and contact settings on ${client.config().projectId}/${client.config().dataset}.`)
  if (!apply) return

  const backup = join(await mkdtemp(join(tmpdir(), 'tayyaba-selected-works-')), 'before.json')
  await writeFile(backup, JSON.stringify({documents, media}, null, 2))
  console.log(`Saved the source snapshot to ${backup}.`)

  const publicDir = resolve('..', 'web', 'public')
  const [logo, favicon] = await Promise.all([
    readFile(join(publicDir, 'images', 'Art_by_Tayyaba.svg')),
    readFile(join(publicDir, 'favicon.ico')),
  ])
  const [logoAsset, faviconAsset] = await Promise.all([
    client.assets.upload('image', logo, {filename: 'Art_by_Tayyaba.svg', contentType: 'image/svg+xml'}),
    client.assets.upload('file', favicon, {filename: 'favicon.ico', contentType: 'image/x-icon'}),
  ])

  const transaction = client.transaction().createIfNotExists({
    _id: collectionId,
    _type: 'collection',
    title: 'Selected Works',
    slug: {_type: 'slug', current: 'selected-works'},
    artworks: artworkRefs,
    videos: videoRefs,
  })

  transaction.createIfNotExists({_id: homeId, _type: 'homePage', ...hero})
  for (const id of [homeId, `drafts.${homeId}`]) {
    const document = existing.get(id)
    if (document) transaction.patch(id, (patch) => patch.ifRevisionId(document._rev).set(hero).unset(obsoleteHomeFields))
  }

  const branding = {
    contactEmail,
    logo: {_type: 'imageWithAlt', alt: 'Art by Tayyaba logo', asset: reference(logoAsset._id)},
    favicon: {_type: 'file', asset: reference(faviconAsset._id)},
  }
  transaction.createIfNotExists({
    _id: settingsId,
    _type: 'siteSettings',
    siteTitle: 'Tayyaba Majeed Art',
    artistName: 'Tayyaba Majeed',
    socialLinks: [instagram],
    ...branding,
  })
  for (const id of [settingsId, `drafts.${settingsId}`]) {
    const document = existing.get(id)
    if (!document) continue
    const socials = document.socialLinks ?? []
    const instagramIndex = socials.findIndex((link) =>
      link.platform?.trim().toLowerCase() === 'instagram' || /^https?:\/\/(?:www\.)?instagram\.com\//i.test(link.url ?? ''),
    )
    const socialLinks = instagramIndex < 0
      ? [...socials, instagram]
      : socials.map((link, index) => index === instagramIndex ? {...instagram, _key: link._key} : link)
    transaction.patch(id, (patch) => patch.ifRevisionId(document._rev).set({...branding, socialLinks}))
  }

  const result = await transaction.commit({visibility: 'sync'})
  console.log(`Saved Sanity transaction ${result.transactionId}.`)
}

migrate().catch((error: unknown) => {
  console.error(error)
  process.exitCode = 1
})
