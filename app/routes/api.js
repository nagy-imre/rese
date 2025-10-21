//Nagy Imre, 2025-10-21, II/E

import Router from 'express';

import ResearchController from '../controllers/researchController.js';
import ResearchersController from '../controllers/researchersController.js';

const router = Router();

router.get('/research', ResearchController.index);
router.post('/research', ResearchController.store);
router.put('/research', ResearchController.update);
router.delete('/research', ResearchController.destroy);

router.get('/researchers', ResearchersController.index);
router.post('/researchers', ResearchersController.store);
router.put('/researchers', ResearchersController.update);
router.delete('/researchers', ResearchersController.destroy);

export default router;