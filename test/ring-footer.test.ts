import { expect, test } from 'bun:test'
import { bundledTemplate, footerHtmlSync } from '@profullstack/footer'
import { ringFooter, setRingFooter } from '../src/ring-footer.ts'

test('a refreshed footer with every launch-directory icon is accepted, not dropped by the size cap', () => {
  const next = footerHtmlSync({ site: 'https://seo.rank.pit.world/' })
  expect(bundledTemplate.footer).toContain('pfs-footer__dirs')
  expect(next.length).toBeGreaterThan(64_000)
  expect(setRingFooter(next)).toBe(true)
  expect(ringFooter()).toBe(next)
})

test('a page that is not our footer is refused', () => {
  expect(setRingFooter('<p>nope</p>')).toBe(false)
  expect(setRingFooter('/ring/profullstack'.padEnd(1_000_001))).toBe(false)
})
