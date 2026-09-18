import {defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage', title: 'Home page', type: 'document', groups: [{name: 'hero', title: 'Hero', default: true}, {name: 'collections', title: 'Collections'}, {name: 'seo', title: 'SEO'}],
  fields: [
    defineField({name: 'eyebrow', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeading', type: 'string', group: 'hero', validation: (Rule) => Rule.required()}),
    defineField({name: 'heroBody', type: 'text', rows: 3, group: 'hero'}),
    defineField({name: 'heroArtwork', type: 'reference', to: [{type: 'artwork'}], group: 'hero', validation: (Rule) => Rule.required()}),
    defineField({name: 'exploreLinkLabel', type: 'string', group: 'hero', initialValue: 'Explore the work'}),
    defineField({name: 'featuredCollections', type: 'array', of: [{type: 'reference', to: [{type: 'collection'}]}], group: 'collections', validation: (Rule) => Rule.required().min(1).max(3).unique()}),
    defineField({name: 'seo', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})
