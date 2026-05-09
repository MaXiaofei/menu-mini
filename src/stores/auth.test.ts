import { createPinia, setActivePinia } from 'pinia'
import { describe, expect, it } from 'vitest'
import { useAuthStore } from './auth'

describe('mini auth store', () => {
  it('allows mini client only when scope contains mini', () => {
    setActivePinia(createPinia())
    const store = useAuthStore()
    store.setSession({
      accessToken: 'token-1',
      refreshToken: 'refresh-1',
      clientScopes: ['mini'],
    })
    expect(store.clientScopes.includes('mini')).toBe(true)
    expect(store.accessToken).toBe('token-1')
  })
})

