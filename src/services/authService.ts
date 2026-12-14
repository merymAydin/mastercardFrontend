import { api } from './api'
import type { AuthCredentials, AuthResponse } from '../types/api'

export async function login(credentials: AuthCredentials): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/login', credentials)
  return data
}

export async function register(credentials: AuthCredentials): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/register', credentials)
  return data
}
