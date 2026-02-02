import { Router } from 'express';
import { body } from 'express-validator';
import { ContentController } from '../controllers/content.controller';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

router.use(authenticate);

router.post(
  '/generate',
  [
    body('prompt').trim().isLength({ min: 1, max: 5000 }),
    body('content_type').optional().isString(),
    body('title').optional().trim().isLength({ max: 500 }),
    body('parameters').optional().isObject(),
    validate,
  ],
  ContentController.generate
);

router.get('/', ContentController.getContent);

router.get('/:id', ContentController.getContentById);

router.delete('/:id', ContentController.deleteContent);

export default router;
