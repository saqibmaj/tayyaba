import {createClient} from '@sanity/client'

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID
const dataset = import.meta.env.PUBLIC_SANITY_DATASET
const apiVersion = import.meta.env.PUBLIC_SANITY_API_VERSION || '2026-09-18'

export const sanityConfigured = Boolean(projectId && dataset)

export const sanity = sanityConfigured
  ? createClient({projectId: projectId!, dataset: dataset!, apiVersion, useCdn: true, perspective: 'published'})
  : null

export async function safeFetch<T>(query: string, params: Record<string, unknown> = {}, fallback: T): Promise<T> {
  if (!sanity) return fallback
  try {
    return await sanity.fetch<T>(query, params)
  } catch (error) {
    console.warn('[Sanity] Published content could not be loaded; rendering the safe fallback.', error instanceof Error ? error.message : error)
    return fallback
  }
}
