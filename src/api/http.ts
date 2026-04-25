import { useAuthStore } from '../stores/auth'

const DEFAULT_BASE_URL = 'http://localhost:8080'

export async function request<T>(url: string, options: UniApp.RequestOptions = {}): Promise<T> {
  const authStore = useAuthStore()
  const header: Record<string, string> = {
    ...(options.header as Record<string, string> | undefined),
  }
  if (authStore.accessToken) {
    header.Authorization = `Bearer ${authStore.accessToken}`
  }

  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      url: `${DEFAULT_BASE_URL}${url}`,
      header,
      success: (resp) => resolve(resp.data as T),
      fail: reject,
    })
  })
}

