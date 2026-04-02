const request = require('supertest');
const express = require('express');
const { chatValidation } = require('../middleware/validators');

function createTestApp() {
  const app = express();
  app.use(express.json());

  app.post('/api/chat', chatValidation, (req, res) => {
    res.json({ success: true, message: req.body.message });
  });

  return app;
}

describe('Chat validation', () => {
  let app;

  beforeAll(() => {
    app = createTestApp();
  });

  it('should reject empty message', async () => {
    const res = await request(app).post('/api/chat').send({ message: '' });
    expect(res.status).toBe(400);
  });

  it('should reject missing message', async () => {
    const res = await request(app).post('/api/chat').send({});
    expect(res.status).toBe(400);
  });

  it('should reject message over 2000 chars', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ message: 'a'.repeat(2001) });
    expect(res.status).toBe(400);
  });

  it('should reject non-array conversationHistory', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ message: 'hello', conversationHistory: 'not-an-array' });
    expect(res.status).toBe(400);
  });

  it('should accept valid chat message', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ message: 'Show me pasta recipes' });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('should accept message with conversation history', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({
        message: 'Show me more',
        conversationHistory: [
          { role: 'user', content: 'pasta recipes' },
          { role: 'assistant', content: 'Here are some options' },
        ],
      });
    expect(res.status).toBe(200);
  });
});

describe('Input sanitization', () => {
  it('should be available from llamaService', () => {
    const { processChat } = require('../services/llamaService');
    expect(typeof processChat).toBe('function');
  });
});
