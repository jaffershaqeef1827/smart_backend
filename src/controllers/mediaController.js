import { uploadMediaToColorlight } from '../services/mediaService.js';

export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        isSuccess: false, 
        error: 'No file uploaded' 
      });
    }

    console.log('Received file:', {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size
    });

    const result = await uploadMediaToColorlight({ file: req.file });
    
    if (result.success) {
      return res.json({
        isSuccess: true,
        message: 'File uploaded successfully',
        data: result.data, // This contains all the ColorLight response data including source_url
        source_url: result.data.source_url // Also provide direct access to source_url
      });
    } else {
      return res.status(result.status || 500).json({
        isSuccess: false,
        error: result.error
      });
    }
  } catch (error) {
    console.error('Controller error:', error);
    return res.status(500).json({
      isSuccess: false,
      error: 'Internal server error'
    });
  }
};