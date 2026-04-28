import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { User } from '../db';

const router = Router();

// Get user profile
router.get('/profile', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const user = await User.findById(userId).select('-password').lean();
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({
      id: user._id.toString(),
      email: user.email,
      provider: user.provider,
      hasGrokApiKey: !!user.grokApiKey,
      hasCompletedSetup: user.hasCompletedSetup
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Update Groq API key
router.post('/grok-setup', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { grokApiKey, skipSetup } = req.body;

    const updateData: any = {
      hasCompletedSetup: true,
      updatedAt: new Date()
    };

    if (grokApiKey) {
      updateData.grokApiKey = grokApiKey;
    }

    await User.findByIdAndUpdate(userId, updateData);
    
    res.json({ 
      success: true, 
      message: skipSetup ? 'Setup skipped' : 'Groq API key saved successfully' 
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Get Groq API key (for making requests)
router.get('/grok-key', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const user = await User.findById(userId).select('grokApiKey').lean();
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ 
      hasKey: !!user.grokApiKey,
      key: user.grokApiKey || null
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
