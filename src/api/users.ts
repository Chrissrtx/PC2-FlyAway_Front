import api from './client'
import type { NewIdResponse, RegisterRequest, User } from '../types'

export async function registerUser(payload: RegisterRequest): Promise<NewIdResponse> {
  const { data } = await api.post<NewIdResponse>('/users/register', payload)
  return data
}

export async function getCurrentUser(): Promise<User> {
  const { data } = await api.get<User>('/users/current')
  return data
}
