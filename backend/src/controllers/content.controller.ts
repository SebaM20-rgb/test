import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { ContentModel } from '../models/Content';
import { ApiUsageModel } from '../models/ApiUsage';
import skyreelsService from '../services/skyreels.service';

export class ContentController {
  static async generate(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { prompt, content_type, parameters, title } = req.body;
      const userId = req.userId!;

      if (!prompt || prompt.trim().length === 0) {
        res.status(400).json({ error: 'Prompt is required' });
        return;
      }

      const skyreelsResponse = await skyreelsService.generateContent({
        prompt,
        content_type,
        parameters,
      });

      const content = await ContentModel.create({
        user_id: userId,
        title: title || `Generated content - ${new Date().toLocaleDateString()}`,
        content: skyreelsResponse.content,
        content_type: content_type || 'text',
        parameters,
        skyreels_response: skyreelsResponse,
        status: 'completed',
      });

      await ApiUsageModel.track(userId, '/api/generate', skyreelsResponse.tokens_used || 0);

      res.status(201).json({
        message: 'Content generated successfully',
        content: {
          id: content.id,
          title: content.title,
          content: content.content,
          content_type: content.content_type,
          created_at: content.created_at,
        },
      });
    } catch (error: any) {
      console.error('Content generation error:', error);
      const message = error.message || 'Failed to generate content';
      res.status(500).json({ error: message });
    }
  }

  static async getContent(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;

      const contents = await ContentModel.findByUserId(userId, limit, offset);

      res.json({
        contents: contents.map(c => ({
          id: c.id,
          title: c.title,
          content: c.content,
          content_type: c.content_type,
          created_at: c.created_at,
        })),
        pagination: {
          limit,
          offset,
          count: contents.length,
        },
      });
    } catch (error) {
      console.error('Get content error:', error);
      res.status(500).json({ error: 'Failed to retrieve content' });
    }
  }

  static async getContentById(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const contentId = parseInt(req.params.id);

      if (isNaN(contentId)) {
        res.status(400).json({ error: 'Invalid content ID' });
        return;
      }

      const content = await ContentModel.findById(contentId, userId);

      if (!content) {
        res.status(404).json({ error: 'Content not found' });
        return;
      }

      res.json({
        id: content.id,
        title: content.title,
        content: content.content,
        content_type: content.content_type,
        parameters: content.parameters,
        created_at: content.created_at,
      });
    } catch (error) {
      console.error('Get content by ID error:', error);
      res.status(500).json({ error: 'Failed to retrieve content' });
    }
  }

  static async deleteContent(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const contentId = parseInt(req.params.id);

      if (isNaN(contentId)) {
        res.status(400).json({ error: 'Invalid content ID' });
        return;
      }

      const deleted = await ContentModel.delete(contentId, userId);

      if (!deleted) {
        res.status(404).json({ error: 'Content not found' });
        return;
      }

      res.json({ message: 'Content deleted successfully' });
    } catch (error) {
      console.error('Delete content error:', error);
      res.status(500).json({ error: 'Failed to delete content' });
    }
  }
}
