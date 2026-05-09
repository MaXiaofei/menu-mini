import { request } from './http'

interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export interface Ingredient {
  id: number
  name: string
  unit: string
  caloriesKcalPer100g?: number
  giValue?: number
}

export async function listIngredients(pageNum = 1, pageSize = 20): Promise<Ingredient[]> {
  const resp = await request<ApiResponse<Ingredient[]>>('/api/ingredients?pageNum=' + pageNum + '&pageSize=' + pageSize)
  return resp.data ?? []
}

export async function getIngredientDetail(id: number): Promise<Ingredient> {
  const resp = await request<ApiResponse<Ingredient>>('/api/ingredients/' + id)
  return resp.data
}

