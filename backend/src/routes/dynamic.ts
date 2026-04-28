import express, { Router, Request, Response, NextFunction } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { executeApiAction } from '../services/dynamicApiService';
import { AppConfig } from '../db';
import { APIConfig } from '../types';

const router = Router();

// Custom middleware to handle all paths under /:configId
const dynamicApiHandler = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.userId!;
    
    // Extract configId from the path
    const pathParts = req.path.split('/').filter(Boolean);
    if (pathParts.length < 1) {
      return res.status(404).json({ error: 'Config ID required' });
    }
    
    const configId = pathParts[0];
    const apiPath = '/' + pathParts.slice(1).join('/');

    // Get config
    const appConfig = await AppConfig.findOne({ _id: configId, userId }).lean();

    if (!appConfig) {
      return res.status(404).json({ error: 'Config not found' });
    }

    const apis: APIConfig[] = appConfig.config.apis || [];

    // Find matching API - handle both exact matches and parameterized routes
    let matchedApi: APIConfig | undefined;
    let params: Record<string, string> = {};

    for (const api of apis) {
      if (api.method !== req.method) continue;
      
      // Check for exact match
      if (api.path === apiPath) {
        matchedApi = api;
        break;
      }
      
      // Check for parameterized match (e.g., /items/:id)
      const apiPathParts = api.path.split('/').filter(Boolean);
      const requestPathParts = apiPath.split('/').filter(Boolean);
      
      if (apiPathParts.length === requestPathParts.length) {
        let isMatch = true;
        const tempParams: Record<string, string> = {};
        
        for (let i = 0; i < apiPathParts.length; i++) {
          if (apiPathParts[i].startsWith(':')) {
            // Parameter - extract value
            const paramName = apiPathParts[i].substring(1);
            tempParams[paramName] = requestPathParts[i];
          } else if (apiPathParts[i] !== requestPathParts[i]) {
            // Not a match
            isMatch = false;
            break;
          }
        }
        
        if (isMatch) {
          matchedApi = api;
          params = tempParams;
          break;
        }
      }
    }

    if (!matchedApi) {
      return res.status(404).json({ error: 'API endpoint not found' });
    }

    // Execute action
    const result = await executeApiAction(
      matchedApi,
      userId,
      configId,
      req.body,
      { ...params, ...req.query }
    );

    res.json(result);
  } catch (error: any) {
    console.error('Dynamic API error:', error);
    res.status(400).json({ error: error.message });
  }
};

// Apply auth middleware first, then our handler
router.use(authMiddleware);
router.use(dynamicApiHandler);

export default router;
