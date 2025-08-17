// src/controllers/loginController.js
import { authenticateUser } from '../services/loginService.js';

export const login = async (req, res) => {
  const { userName, password } = req.body;

  if (!userName || !password) {
    return res.status(400).json({ error: 'Missing userName or password' });
  }

  const result = authenticateUser(userName, password);

  if (result?.isSuccess) {
    return res.status(200).json({
      message: 'Login successful',
      user: result.user,
      sessionToken: result.sessionToken,
      isSuccess: true
    });
  } else {
    return res.status(401).json({ error: result.error });
  }
}; 