const API_BASE_URL = 'http://localhost:8081/api'

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  type: string
}

export interface Task {
  id: number
  title: string
  description: string
  status: 'TODO' | 'IN_PROGRESS' | 'DONE'
  createdAt: string
  updatedAt: string
}

export interface TaskRequest {
  title: string
  description: string
  status: 'TODO' | 'IN_PROGRESS' | 'DONE'
}

class ApiService {
  private getAuthToken(): string | null {
    const authToken = useCookie<string | null>('authToken')
    return authToken.value
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getAuthToken()
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {}),
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'An error occurred' }))
      throw new Error(error.message || `HTTP error! status: ${response.status}`)
    }

    // Handle empty responses (e.g., 204 No Content for DELETE requests)
    const contentType = response.headers.get('content-type')
    if (response.status === 204 || !contentType || !contentType.includes('application/json')) {
      return undefined as T
    }

    // Check if response has content before parsing
    const text = await response.text()
    if (!text || text.trim().length === 0) {
      return undefined as T
    }

    return JSON.parse(text) as T
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return this.request<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    })
  }

  // Task endpoints
  async getTasks(): Promise<Task[]> {
    return this.request<Task[]>('/tasks')
  }

  async getTask(id: number): Promise<Task> {
    return this.request<Task>(`/tasks/${id}`)
  }

  async createTask(task: TaskRequest): Promise<Task> {
    return this.request<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(task),
    })
  }

  async updateTask(id: number, task: TaskRequest): Promise<Task> {
    return this.request<Task>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(task),
    })
  }

  async deleteTask(id: number): Promise<void> {
    return this.request<void>(`/tasks/${id}`, {
      method: 'DELETE',
    })
  }
}

export const apiService = new ApiService()

