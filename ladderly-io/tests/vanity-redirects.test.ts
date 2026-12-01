import { describe, expect, it } from 'vitest'
import {
  LADDERLY_AGAINST_CANCER_PATH,
  getVanityRedirects,
} from '~/vanity-redirects.js'

describe('getVanityRedirects', () => {
  it('forwards all Noelle vanity routes to the cancer article', () => {
    const redirects = getVanityRedirects()
    const sources = redirects.map((r) => r.source)

    expect(sources).toEqual(['/noelle', '/noel', '/fcancer', '/f-cancer'])
    for (const redirect of redirects) {
      expect(redirect.destination).toBe(LADDERLY_AGAINST_CANCER_PATH)
      expect(redirect.permanent).toBe(false)
    }
  })

  it('points at a blog post that exists', async () => {
    const fs = await import('node:fs')
    const path = await import('node:path')
    const slug = LADDERLY_AGAINST_CANCER_PATH.replace('/blog/', '')
    const file = path.join(process.cwd(), 'src/app/blog', `${slug}.md`)
    expect(fs.existsSync(file)).toBe(true)
  })
})
