import pool from '../config/database';

export interface ApiUsage {
  id: number;
  user_id: number;
  endpoint: string;
  request_count: number;
  tokens_used: number;
  date: Date;
  created_at: Date;
}

export class ApiUsageModel {
  static async track(userId: number, endpoint: string, tokensUsed: number = 0): Promise<void> {
    await pool.query(
      `INSERT INTO api_usage (user_id, endpoint, request_count, tokens_used, date)
       VALUES ($1, $2, 1, $3, CURRENT_DATE)
       ON CONFLICT (user_id, endpoint, date)
       DO UPDATE SET 
         request_count = api_usage.request_count + 1,
         tokens_used = api_usage.tokens_used + $3`,
      [userId, endpoint, tokensUsed]
    );
  }

  static async getUsageByUser(userId: number, days: number = 30): Promise<ApiUsage[]> {
    const result = await pool.query(
      `SELECT * FROM api_usage 
       WHERE user_id = $1 AND date >= CURRENT_DATE - INTERVAL '${days} days'
       ORDER BY date DESC`,
      [userId]
    );

    return result.rows;
  }
}
