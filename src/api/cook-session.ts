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

export interface CookSessionCreateReq {
  templateId?: number | null
  dishIds?: number[]
  startedAt: string
}

export interface CookSessionMineItem {
  id: number
  templateId?: number | null
  templateName?: string | null
  startedAt: string
  status: number
}

export interface CookSessionMinePage {
  records: CookSessionMineItem[]
  total: number
}

export interface CookEventVO {
  id: number
  sessionId: number
  eventType: string
  eventTime: string
  content?: string
  remark?: string
}

export interface SessionRetrospectiveVO {
  id: number
  sessionId: number
  summary?: string
  improvement?: string
  retryAdvice?: string
  remark?: string
  updatedAt?: string
}

export async function createCookSession(payload: CookSessionCreateReq): Promise<number> {
  const resp = await request<ApiResponse<{ sessionId: number }>>('/api/cook-sessions', {
    method: 'POST',
    data: {
      templateId: payload.templateId ?? null,
      dishIds: payload.dishIds ?? [],
      startedAt: payload.startedAt,
    },
  })
  const data = unwrap(resp) as { sessionId?: number }
  return data?.sessionId ?? 0
}

export async function listMyCookSessions(pageNum = 1, pageSize = 10): Promise<CookSessionMinePage> {
  const qs = new URLSearchParams({ pageNum: String(pageNum), pageSize: String(pageSize) })
  const resp = await request<ApiResponse<CookSessionMinePage>>(`/api/cook-sessions/current/mine?${qs.toString()}`)
  return unwrap(resp)
}

export async function listCookEvents(sessionId: number): Promise<CookEventVO[]> {
  const resp = await request<ApiResponse<CookEventVO[]>>(`/api/cook-sessions/${sessionId}/events`)
  return unwrap(resp) ?? []
}

export async function appendCookEvent(
  sessionId: number,
  body: { eventType: string; eventTime: string; content?: string },
): Promise<void> {
  const resp = await request<ApiResponse<unknown>>(`/api/cook-sessions/${sessionId}/events`, {
    method: 'POST',
    data: body,
  })
  unwrap(resp)
}

export async function getRetrospective(sessionId: number): Promise<SessionRetrospectiveVO | null> {
  const resp = await request<ApiResponse<SessionRetrospectiveVO | null>>(`/api/cook-sessions/${sessionId}/retrospective`)
  if (resp.code !== 0) throw new Error(resp.message || '请求失败')
  return resp.data ?? null
}

export async function saveRetrospective(
  sessionId: number,
  body: { summary?: string; improvement?: string; retryAdvice?: string; remark?: string },
): Promise<void> {
  const resp = await request<ApiResponse<unknown>>(`/api/cook-sessions/${sessionId}/retrospective`, {
    method: 'PUT',
    data: body,
  })
  unwrap(resp)
}
