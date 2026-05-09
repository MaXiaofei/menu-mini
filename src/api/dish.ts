import { request } from './http'

interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export interface Dish {
  id: number
  name: string
  durationMin: number
  difficulty: number
  status: number
}

export async function listDishes(pageNum = 1, pageSize = 20): Promise<Dish[]> {
  const resp = await request<ApiResponse<Dish[]>>('/api/dishes?pageNum=' + pageNum + '&pageSize=' + pageSize)
  return resp.data ?? []
}

export async function getDishDetail(id: number): Promise<Dish> {
  const resp = await request<ApiResponse<Dish>>('/api/dishes/' + id)
  return resp.data
}

