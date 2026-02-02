export interface User {
  id: number;
  email: string;
  first_name?: string;
  last_name?: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface GeneratedContent {
  id: number;
  title?: string;
  content: string;
  content_type?: string;
  parameters?: any;
  created_at: string;
}

export interface ContentGenerateRequest {
  prompt: string;
  content_type?: string;
  title?: string;
  parameters?: {
    temperature?: number;
    max_tokens?: number;
    tone?: string;
    style?: string;
    [key: string]: any;
  };
}

export interface ContentResponse {
  message: string;
  content: GeneratedContent;
}

export interface ContentListResponse {
  contents: GeneratedContent[];
  pagination: {
    limit: number;
    offset: number;
    count: number;
  };
}
