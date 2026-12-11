import {createClient} from '@sanity/client'

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID?.trim()
const dataset = import.meta.env.PUBLIC_SANITY_DATASET?.trim()
const apiVersion = import.meta.env.PUBLIC_SANITY_API_VERSION?.trim() || '2026-09-18'

if (!projectId || !dataset) {
  throw new Error('[Sanity] Set PUBLIC_SANITY_PROJECT_ID and PUBLIC_SANITY_DATASET in web/.env or the build environment. See web/.env.example.')
}

export const sanity = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: 'published',
})

export async function fetchPublished<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  try {
    return await sanity.fetch<T>(query, params)
  } catch (cause) {
    const detail = cause instanceof Error ? cause.message : String(cause)
    throw new Error(`[Sanity] Unable to fetch published content from ${projectId}/${dataset}: ${detail}`, {cause})
  }
}
