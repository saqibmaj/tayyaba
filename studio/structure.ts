import type {StructureResolver} from 'sanity/structure'

const singleton = (S: Parameters<StructureResolver>[0], title: string, schemaType: string, id: string) =>
  S.listItem().title(title).id(id).child(S.document().schemaType(schemaType).documentId(id).title(title))

export const structure: StructureResolver = (S) => S.list().title('Content').items([
  S.listItem().title('Artwork & media').child(S.list().title('Artwork & media').items([
    S.documentTypeListItem('artwork').title('Artworks'),
    S.documentTypeListItem('collection').title('Collections'),
    S.documentTypeListItem('video').title('Videos'),
  ])),
  S.divider(),
  S.listItem().title('Site pages').child(S.list().title('Site pages').items([
    singleton(S, 'Home page', 'homePage', 'homePage'),
    singleton(S, 'About page', 'artistProfile', 'artistProfile'),
    singleton(S, 'Site settings', 'siteSettings', 'siteSettings'),
  ])),
])
