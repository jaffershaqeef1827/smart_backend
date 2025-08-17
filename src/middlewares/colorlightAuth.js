// src/middlewares/colorlightAuth.js
import axios from 'axios';

const COLORLIGHT_BASE_URL = process.env.COLORLIGHT_CLOUD_DOMAIN;
const COLORLIGHT_USERNAME = process.env.COLORLIGHT_USERNAME;
const COLORLIGHT_PASSWORD = process.env.COLORLIGHT_PASSWORD;

const colorlightAuth = async (req, res, next) => {
  try {
    const params = new URLSearchParams();
    params.append('log', COLORLIGHT_USERNAME);
    params.append('pwd', COLORLIGHT_PASSWORD);

    const response = await axios.post(
      `${COLORLIGHT_BASE_URL}/wp-login.php`,
      params,
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );

    if (response.data && response.data.result === 'success') {
      let sessionToken = null;
      if (response.headers['set-cookie']) {
        const setCookie = response.headers['set-cookie'];
        const sessionCookie = setCookie.find(cookie => cookie.includes('SESSION='));
        if (sessionCookie) {
          sessionToken = sessionCookie.split(';')[0].split('=')[1];
        }
      }
      if (!sessionToken && response.data.cookie && response.data.cookie.cookie_value) {
        sessionToken = response.data.cookie.cookie_value;
      }
      if (!sessionToken) {
        return res.status(401).json({
          result: 'fail',
          msg: 'Login succeeded but no session token received.',
          status: 401
        });
      }
      req.sessionToken = sessionToken;
      req.colorlightUser = response.data.user;
      return next();
    } else {
      return res.status(401).json({
        result: 'fail',
        msg: response.data?.msg || 'Login failed',
        status: 401,
        data: response.data?.data || undefined
      });
    }
  } catch (error) {
    console.error('[Colorlight Login Error]:', error.response?.data || error.message);
    return res.status(401).json({
      result: 'fail',
      msg: error.response?.data?.msg || error.message,
      status: 401,
      data: error.response?.data?.data || undefined
    });
  }
};

export default colorlightAuth; 