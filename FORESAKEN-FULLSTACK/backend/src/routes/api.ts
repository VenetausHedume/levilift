import express from 'express';
import { authController } from '../controllers/authController';
import { assessmentController } from '../controllers/assessmentController';
import { profileController } from '../controllers/profileController';
import { authenticate } from '../middleware/auth';

const router = express.Router();

// Auth routes
router.post('/signup', authController.signup);
router.post('/login', authController.login);

// Assessment routes
router.post('/assessments', authenticate, assessmentController.createAssessment);
router.get('/assessments/:id', authenticate, assessmentController.getAssessment);

// Profile routes
router.get('/profile', authenticate, profileController.getProfile);
router.put('/profile', authenticate, profileController.updateProfile);

export default router;