import { Router } from 'express';
import multer from 'multer';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { importCSV, exportCSV } from '../services/csvService';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/import', authMiddleware, upload.single('file'), async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const { tableName, configId, mapping } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    if (!tableName) {
      return res.status(400).json({ error: 'Table name required' });
    }

    if (!configId) {
      return res.status(400).json({ error: 'Config ID required' });
    }

    const csvContent = req.file.buffer.toString('utf-8');
    const parsedMapping = mapping ? JSON.parse(mapping) : undefined;

    const result = await importCSV(csvContent, tableName, userId, configId, parsedMapping);
    res.json(result);
  } catch (error: any) {
    console.error('CSV import error:', error);
    res.status(400).json({ error: error.message });
  }
});

router.get('/export/:configId/:tableName', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const configId = Array.isArray(req.params.configId) 
      ? req.params.configId[0] 
      : req.params.configId;
    const tableName = Array.isArray(req.params.tableName) 
      ? req.params.tableName[0] 
      : req.params.tableName;

    const csv = await exportCSV(tableName, userId, configId);
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${tableName}.csv"`);
    res.send(csv);
  } catch (error: any) {
    console.error('CSV export error:', error);
    res.status(400).json({ error: error.message });
  }
});

export default router;
