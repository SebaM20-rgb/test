import axios, { AxiosInstance } from 'axios';
import dotenv from 'dotenv';

dotenv.config();

export interface SkyreelsGenerateRequest {
  prompt: string;
  content_type?: string;
  parameters?: {
    temperature?: number;
    max_tokens?: number;
    tone?: string;
    style?: string;
    [key: string]: any;
  };
}

export interface SkyreelsGenerateResponse {
  id: string;
  content: string;
  tokens_used?: number;
  metadata?: any;
}

class SkyreelsService {
  private client: AxiosInstance;
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.SKYREELS_API_KEY || '';
    
    if (!this.apiKey) {
      console.warn('Warning: SKYREELS_API_KEY is not set in environment variables');
    }

    this.client = axios.create({
      baseURL: process.env.SKYREELS_API_URL || 'https://api.skyreels.com',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });
  }

  async generateContent(request: SkyreelsGenerateRequest): Promise<SkyreelsGenerateResponse> {
    try {
      const response = await this.client.post('/v1/generate', {
        prompt: request.prompt,
        content_type: request.content_type || 'text',
        parameters: request.parameters || {},
      });

      return {
        id: response.data.id || '',
        content: response.data.content || response.data.text || '',
        tokens_used: response.data.tokens_used || response.data.usage?.total_tokens || 0,
        metadata: response.data.metadata || {},
      };
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const message = error.response?.data?.message || error.message;
        
        if (status === 401) {
          throw new Error('Invalid Skyreels API key');
        } else if (status === 429) {
          throw new Error('Skyreels API rate limit exceeded');
        } else if (status === 400) {
          throw new Error(`Invalid request: ${message}`);
        }
        
        throw new Error(`Skyreels API error: ${message}`);
      }
      
      throw error;
    }
  }

  async checkHealth(): Promise<boolean> {
    try {
      await this.client.get('/health');
      return true;
    } catch {
      return false;
    }
  }
}

export default new SkyreelsService();
