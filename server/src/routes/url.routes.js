import { Router } from 'express';
import { createUrl } from '../controllers/url.controller.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router();

// Protected route: User must be logged in to create a URL
router.post('/', verifyJWT, createUrl);

export default router;
