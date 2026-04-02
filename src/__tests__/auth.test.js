const request = require('supertest');
const express = require('express');
const { registerValidation, loginValidation } = require('../middleware/validators');

// Minimal express app for testing validation
function createTestApp() {
  const app = express();
  app.use(express.json());

  app.post('/register', registerValidation, (req, res) => {
    res.json({ success: true });
  });

  app.post('/login', loginValidation, (req, res) => {
    res.json({ success: true });
  });

  return app;
}

describe('Auth validation', () => {
  let app;

  beforeAll(() => {
    app = createTestApp();
  });

  describe('POST /register', () => {
    it('should reject missing email', async () => {
      const res = await request(app)
        .post('/register')
        .send({ password: 'password123', name: 'Test' });
      expect(res.status).toBe(400);
      expect(res.body.error).toBe('Validation failed');
    });

    it('should reject invalid email', async () => {
      const res = await request(app)
        .post('/register')
        .send({ email: 'notanemail', password: 'password123', name: 'Test' });
      expect(res.status).toBe(400);
    });

    it('should reject short password', async () => {
      const res = await request(app)
        .post('/register')
        .send({ email: 'test@test.com', password: 'short', name: 'Test' });
      expect(res.status).toBe(400);
    });

    it('should reject missing name', async () => {
      const res = await request(app)
        .post('/register')
        .send({ email: 'test@test.com', password: 'password123' });
      expect(res.status).toBe(400);
    });

    it('should accept valid registration data', async () => {
      const res = await request(app)
        .post('/register')
        .send({ email: 'test@test.com', password: 'password123', name: 'Test User' });
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe('POST /login', () => {
    it('should reject missing email', async () => {
      const res = await request(app)
        .post('/login')
        .send({ password: 'password123' });
      expect(res.status).toBe(400);
    });

    it('should reject missing password', async () => {
      const res = await request(app)
        .post('/login')
        .send({ email: 'test@test.com' });
      expect(res.status).toBe(400);
    });

    it('should accept valid login data', async () => {
      const res = await request(app)
        .post('/login')
        .send({ email: 'test@test.com', password: 'password123' });
      expect(res.status).toBe(200);
    });
  });
});

describe('Environment validation', () => {
  it('should export validateEnv function', () => {
    const { validateEnv } = require('../config/env');
    expect(typeof validateEnv).toBe('function');
  });
});
