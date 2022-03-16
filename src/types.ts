export interface Result<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type Status = 'pending' | 'active' | 'completed' | 'failed';

export interface Entity {
  id: string;
  name: string;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
}