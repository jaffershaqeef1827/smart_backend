// src/routes/media.js
import express from 'express';
import multer from 'multer';
import colorlightAuth from '../middlewares/colorlightAuth.js';
import { uploadMedia } from '../controllers/mediaController.js';

const router = express.Router();
const upload = multer(); // In-memory storage

router.post('/api/upload', upload.single('file'), uploadMedia);

export default router;      