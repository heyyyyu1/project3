import express from 'express';
import { getProgress, createOrUpdateProgress, addStudyHours } from '../controllers/progressController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/:roadmapId', protect, getProgress);
router.post('/', protect, createOrUpdateProgress);
router.post('/study-hours', protect, addStudyHours);

export default router;
