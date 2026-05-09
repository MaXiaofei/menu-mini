import { useAuthStore } from '../stores/auth'

const DEFAULT_BASE_URL = 'http://localhost:8080/menu'

export async function request<T>(url: string, options: UniApp.RequestOptions = {}): Promise<T> {
  const authStore = useAuthStore()
  const header: Record<string, string> = {
    ...(options.header as Record<string, string> | undefined),
    'X-Client-Type': 'mini',
  }
  if (authStore.accessToken) {
    header.Authorization = `Bearer ${authStore.accessToken}`
  }

  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      url: `${DEFAULT_BASE_URL}${url}`,
      header,
      success: (resp) => {
        if (resp.statusCode === 401) {
          authStore.clearSession()
          uni.navigateTo({ url: '/pages/login/index' })
          reject(new Error('登录已失效，请重新登录'))
          return
        }
        resolve(resp.data as T)
      },
      fail: reject,
    })
  })
}

