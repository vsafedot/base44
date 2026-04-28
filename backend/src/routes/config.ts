import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { AppConfig } from '../db';
import { createTableFromSchema } from '../db/dynamicSchema';
import { AppConfig as AppConfigType } from '../types';

const router = Router();

router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const config: AppConfigType = req.body;
    const userId = req.userId!;

    // Validate config
    if (!config.name) {
      return res.status(400).json({ error: 'Config name required' });
    }

    // Save config
    const appConfig = await AppConfig.create({
      userId,
      name: config.name,
      config
    });

    // Register database schemas if defined
    if (config.database?.tables) {
      for (const table of config.database.tables) {
        await createTableFromSchema(table, userId);
      }
    }

    res.json({ 
      success: true, 
      config: {
        id: appConfig._id.toString(),
        name: appConfig.name,
        config: appConfig.config,
        createdAt: appConfig.createdAt
      }
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const configs = await AppConfig.find({ userId }).sort({ createdAt: -1 }).lean();
    
    res.json(configs.map(c => ({
      id: c._id.toString(),
      name: c.name,
      config: c.config,
      created_at: c.createdAt,
      updated_at: c.updatedAt
    })));
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;
    
    const appConfig = await AppConfig.findOne({ _id: id, userId }).lean();
    
    if (!appConfig) {
      return res.status(404).json({ error: 'Config not found' });
    }
    
    res.json({
      id: appConfig._id.toString(),
      name: appConfig.name,
      config: appConfig.config,
      created_at: appConfig.createdAt,
      updated_at: appConfig.updatedAt
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;
    const config: AppConfigType = req.body;

    const appConfig = await AppConfig.findOneAndUpdate(
      { _id: id, userId },
      { config, updatedAt: new Date() },
      { new: true }
    ).lean();
    
    if (!appConfig) {
      return res.status(404).json({ error: 'Config not found' });
    }
    
    res.json({ 
      success: true, 
      config: {
        id: appConfig._id.toString(),
        name: appConfig.name,
        config: appConfig.config,
        updated_at: appConfig.updatedAt
      }
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;

    const appConfig = await AppConfig.findOneAndDelete({ _id: id, userId });
    
    if (!appConfig) {
      return res.status(404).json({ error: 'Config not found' });
    }
    
    res.json({ success: true });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
