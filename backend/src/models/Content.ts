import pool from '../config/database';

export interface GeneratedContent {
  id: number;
  user_id: number;
  title?: string;
  content: string;
  content_type?: string;
  parameters?: any;
  skyreels_response?: any;
  status: string;
  created_at: Date;
  updated_at: Date;
}

export interface ContentCreate {
  user_id: number;
  title?: string;
  content: string;
  content_type?: string;
  parameters?: any;
  skyreels_response?: any;
  status?: string;
}

export class ContentModel {
  static async create(contentData: ContentCreate): Promise<GeneratedContent> {
    const { user_id, title, content, content_type, parameters, skyreels_response, status } = contentData;

    const result = await pool.query(
      `INSERT INTO generated_content 
       (user_id, title, content, content_type, parameters, skyreels_response, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [user_id, title, content, content_type, JSON.stringify(parameters), JSON.stringify(skyreels_response), status || 'completed']
    );

    return result.rows[0];
  }

  static async findByUserId(userId: number, limit: number = 50, offset: number = 0): Promise<GeneratedContent[]> {
    const result = await pool.query(
      `SELECT * FROM generated_content 
       WHERE user_id = $1 
       ORDER BY created_at DESC 
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    return result.rows;
  }

  static async findById(id: number, userId: number): Promise<GeneratedContent | null> {
    const result = await pool.query(
      'SELECT * FROM generated_content WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    return result.rows[0] || null;
  }

  static async delete(id: number, userId: number): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM generated_content WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    return result.rowCount !== null && result.rowCount > 0;
  }
}
