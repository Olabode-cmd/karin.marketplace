export interface ApiError {
  message: string;
  statusCode: number;
  code?: string;
}

export interface PaginationParams {
  limit?: number;
  skip?: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
