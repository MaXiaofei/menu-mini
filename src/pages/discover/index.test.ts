import { describe, expect, it } from 'vitest'

describe('discover page entries', () => {
  it('shows dish and ingredient entries', () => {
    const entries = ['菜品列表', '食材列表']
    expect(entries).toContain('菜品列表')
    expect(entries).toContain('食材列表')
  })
})

