// src/services/loginService.js
import crypto from 'crypto';

export function authenticateUser(userName, password) {
  const validUser = 'admin';
  const validPassword = 'admin123';

  if (userName === validUser && password === validPassword) {
    const sessionToken = Array.from(crypto.getRandomValues(new Uint8Array(16)))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
    
    return {
      user: { userName },
      sessionToken,
      isSuccess: true
    };
  } else {
    return {
      isSuccess: false,
      error: 'Invalid username or password'
    };
  }
}