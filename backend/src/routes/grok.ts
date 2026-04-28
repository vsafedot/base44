import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { askGroq } from '../services/groqService';

const router = Router();

router.post('/ask', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { prompt, context } = req.body;
    const userId = req.userId!;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt required' });
    }

    const response = await askGroq(prompt, userId, context);
    res.json({ response });
  } catch (error: any) {
    console.error('Groq API error:', error);
    res.status(400).json({ error: error.message });
  }
});

export default router;
