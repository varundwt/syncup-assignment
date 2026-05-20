import { Router } from 'express';
import { getFeed, createFeed } from '../controllers/feedController';

const router = Router();

router.get('/', getFeed);
router.post('/', createFeed);

export default router;
