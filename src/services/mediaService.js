import axios from 'axios';
import FormData from 'form-data';

export async function uploadMediaToColorlight({ file }) {
  try {
    const COLORLIGHT_BASE_URL = process.env.COLORLIGHT_CLOUD_DOMAIN;
    const userName = process.env.COLORLIGHT_USERNAME;
    const password = process.env.COLORLIGHT_PASSWORD;

    // Debug: Log the environment variables (remove in production)
    console.log('Base URL:', COLORLIGHT_BASE_URL);
    console.log('Username:', userName);
    console.log('Password exists:', !!password);

    // Validate environment variables
    if (!COLORLIGHT_BASE_URL || !userName || !password) {
      throw new Error('Missing required environment variables');
    }

    // Ensure the URL is properly formatted
    const baseUrl = COLORLIGHT_BASE_URL.endsWith('/') 
      ? COLORLIGHT_BASE_URL.slice(0, -1) 
      : COLORLIGHT_BASE_URL;
    
    const uploadUrl = `${baseUrl}/wp-json/wp/v2/media`;
    
    console.log('Upload URL:', uploadUrl);

    // Create Basic Auth header
    const authHeader = `Basic ${Buffer.from(`${userName}:${password}`).toString('base64')}`;

    // Create FormData with your specific domain
    const form = new FormData();
    form.append('file', file.buffer, {
      filename: file.originalname,
      contentType: file.mimetype
    });

    const uploadRes = await axios.post(uploadUrl, form, {
      headers: {
        ...form.getHeaders(),
        'Authorization': authHeader
      },
      maxContentLength: Infinity,
      maxBodyLength: Infinity,
      timeout: 30000
    });

    console.log('Upload successful:', uploadRes.status);
    return { success: true, data: uploadRes.data };

  } catch (error) {
    console.error('Upload error details:', {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      url: error.config?.url
    });

    return {
      success: false,
      error: error.response?.data?.message || error.message,
      status: error.response?.status
    };
  }
}

