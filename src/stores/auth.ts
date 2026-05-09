import { defineStore } from 'pinia'

export interface LoginSession {
  accessToken: string
  refreshToken: string
  nickname?: string
  clientScopes: string[]
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: '',
    refreshToken: '',
    nickname: '',
    clientScopes: [] as string[],
  }),
  actions: {
    setSession(session: LoginSession) {
      this.accessToken = session.accessToken
      this.refreshToken = session.refreshToken
      this.nickname = session.nickname ?? ''
      this.clientScopes = session.clientScopes
    },
    clearSession() {
      this.accessToken = ''
      this.refreshToken = ''
      this.nickname = ''
      this.clientScopes = []
    },
    hasClientScope(clientType: string) {
      return this.clientScopes.includes(clientType)
    },
  },
})

