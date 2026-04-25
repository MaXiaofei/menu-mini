import { request } from './http'

export interface LoginReq {
  username: string
  password: string
  clientType: 'mini'
}

export interface LoginResp {
  accessToken: string
  refreshToken: string
  expiresIn: number
  nickname?: string
  clientScopes: string[]
}

interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export async function login(req: LoginReq): Promise<LoginResp> {
  const resp = await request<ApiResponse<LoginResp>>('/api/auth/login', {
    method: 'POST',
    data: req,
  })
  return resp.data
}

