import {Router} from 'express';
import { register ,login} from '../controllers/auth.controller.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);

router.get('/me', verifyJWT, (req, res) => {
    res.json({ user: req.user , message: 'Access to protected route granted' });
});

export default router;