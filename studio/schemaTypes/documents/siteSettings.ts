import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings', title: 'Site settings', type: 'document', groups: [{name: 'identity', title: 'Identity', default: true}, {name: 'contact', title: 'Contact'}, {name: 'seo', title: 'SEO'}],
  fields: [
    defineField({name: 'siteTitle', type: 'string', group: 'identity', validation: (Rule) => Rule.required()}),
    defineField({name: 'artistName', type: 'string', group: 'identity', validation: (Rule) => Rule.required()}),
    defineField({name: 'logo', type: 'imageWithAlt', group: 'identity', description: 'Logo displayed in the navigation as a link to the home page.'}),
    defineField({name: 'favicon', type: 'file', group: 'identity', options: {accept: '.ico'}, description: 'ICO file displayed in the browser tab.'}),
    defineField({name: 'contactEmail', type: 'email', group: 'contact'}),
    defineField({name: 'contactPhone', type: 'string', group: 'contact'}),
    defineField({name: 'location', title: 'Location text', type: 'string', group: 'contact'}),
    defineField({name: 'socialLinks', type: 'array', of: [{type: 'socialLink'}], group: 'contact'}),
    defineField({name: 'footerText', type: 'string', group: 'identity'}),
    defineField({name: 'defaultSeo', type: 'seo', group: 'seo'}),
    defineField({name: 'defaultSocialImage', type: 'imageWithAlt', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
