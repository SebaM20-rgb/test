import axios, { AxiosInstance } from 'axios';
import { AuthResponse, ContentGenerateRequest, ContentResponse, ContentListResponse, GeneratedContent } from '../types';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: '/api',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  async register(email: string, password: string, firstName?: string, lastName?: string): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/register', {
      email,
      password,
      first_name: firstName,
      last_name: lastName,
    });
    return response.data;
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    return response.data;
  }

  async generateContent(request: ContentGenerateRequest): Promise<ContentResponse> {
    const response = await this.client.post<ContentResponse>('/content/generate', request);
    return response.data;
  }

  async getContent(limit?: number, offset?: number): Promise<ContentListResponse> {
    const response = await this.client.get<ContentListResponse>('/content', {
      params: { limit, offset },
    });
    return response.data;
  }

  async getContentById(id: number): Promise<GeneratedContent> {
    const response = await this.client.get<GeneratedContent>(`/content/${id}`);
    return response.data;
  }

  async deleteContent(id: number): Promise<void> {
    await this.client.delete(`/content/${id}`);
  }
}

export default new ApiService();
