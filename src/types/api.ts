/**
 * Shared API types for the future Spring Boot integration.
 * These are placeholders and contain no business logic.
 */
export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface ApiError {
  status: number
  message: string
}
