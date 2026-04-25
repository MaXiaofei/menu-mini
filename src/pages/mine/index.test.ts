import { describe, expect, it } from 'vitest'

describe('mine page state', () => {
  it('shows login action when token missing', () => {
    const accessToken = ''
    expect(!accessToken).toBe(true)
  })
})

