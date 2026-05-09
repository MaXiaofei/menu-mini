export function needsLogin(accessToken: string): boolean {
  return !accessToken
}

export function ensureLogin(accessToken: string): boolean {
  if (needsLogin(accessToken)) {
    uni.navigateTo({ url: '/pages/login/index' })
    return false
  }
  return true
}

export function ensureMiniScope(clientScopes: string[]): boolean {
  if (!clientScopes.includes('mini')) {
    uni.showToast({ title: '当前账号无小程序权限', icon: 'none' })
    uni.navigateTo({ url: '/pages/login/index' })
    return false
  }
  return true
}

export function ensureMiniAccess(accessToken: string, clientScopes: string[]): boolean {
  if (!ensureLogin(accessToken)) {
    return false
  }
  return ensureMiniScope(clientScopes)
}

