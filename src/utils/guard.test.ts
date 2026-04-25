import { describe, expect, it } from 'vitest'
import { ensureMiniAccess, ensureMiniScope, needsLogin } from './guard'

describe('guard', () => {
  it('redirects to login when token missing', () => {
    expect(needsLogin('')).toBe(true)
  })

  it('allows when token exists', () => {
    expect(needsLogin('token-1')).toBe(false)
  })

  it('matches mini scope access rule', () => {
    expect(ensureMiniScope(['mini'])).toBe(true)
  })

  it('returns true when token and mini scope both valid', () => {
    expect(ensureMiniAccess('token-1', ['mini'])).toBe(true)
  })
})

