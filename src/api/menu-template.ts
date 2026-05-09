import { request } from './http'

interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

function unwrap<T>(resp: ApiResponse<T>): T {
  if (resp.code !== 0) {
    throw new Error(resp.message || '请求失败')
  }
  return resp.data as T
}

export interface MenuTemplate {
  id: number
  name: string
  templateType: number
  scene?: string
  flavor?: string
  crowd?: string
  description?: string
  status: number
}

export interface MenuTemplatePage {
  records: MenuTemplate[]
  total: number
}

export interface MenuTemplateDetail extends MenuTemplate {
  dishIds: number[]
}

export async function pageMenuTemplates(pageNum = 1, pageSize = 20, name?: string): Promise<MenuTemplatePage> {
  const qs = new URLSearchParams({ pageNum: String(pageNum), pageSize: String(pageSize) })
  if (name) qs.set('name', name)
  const resp = await request<ApiResponse<MenuTemplatePage>>(`/api/menu-templates?${qs.toString()}`)
  return unwrap(resp)
}

export async function getMenuTemplateDetail(id: number): Promise<MenuTemplateDetail> {
  const resp = await request<ApiResponse<MenuTemplateDetail>>(`/api/menu-templates/${id}`)
  return unwrap(resp)
}
