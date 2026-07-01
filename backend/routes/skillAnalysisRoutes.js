import express from 'express';
import { analyzeSkillGap, getSkillAnalyses, getSkillAnalysisById } from '../controllers/skillAnalysisController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/analyze', protect, analyzeSkillGap);
router.get('/', protect, getSkillAnalyses);
router.get('/:id', protect, getSkillAnalysisById);

export default router;
