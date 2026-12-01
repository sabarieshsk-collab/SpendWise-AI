import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import cors from 'cors';
import errorHandler from '../src/middleware/errorHandler.js';

test('CORS Origin Enforcement Test Suite', async (t) => {
  const allowedOrigins = ['https://spend-wise-ai-phi.vercel.app', 'http://localhost:3000'];

  const app = express();
  app.use(
    cors({
      origin: (origin, callback) => {
        const normalized = origin ? origin.replace(/\/$/, '') : '';
        if (!origin || allowedOrigins.includes(normalized)) {
          callback(null, true);
        } else {
          const corsError = new Error(`CORS policy does not allow access from ${origin}`);
          corsError.status = 403;
          corsError.statusCode = 403;
          callback(corsError);
        }
      },
      credentials: true
    })
  );
  app.get('/api/health', (req, res) => res.status(200).json({ status: 'ok' }));
  app.use(errorHandler);

  const server = app.listen(0);
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}/api/health`;

  t.after(() => server.close());

  await t.test('Allows trusted origin with 200 and Access-Control-Allow-Credentials', async () => {
    const res = await fetch(baseUrl, {
      headers: { Origin: 'https://spend-wise-ai-phi.vercel.app' }
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('access-control-allow-origin'), 'https://spend-wise-ai-phi.vercel.app');
    assert.equal(res.headers.get('access-control-allow-credentials'), 'true');
  });

  await t.test('Rejects disallowed origin with HTTP 403', async () => {
    const res = await fetch(baseUrl, {
      headers: { Origin: 'https://evil-attacker.example.com' }
    });
    assert.equal(res.status, 403);
    const data = await res.json();
    assert.equal(data.success, false);
    assert.ok(data.error.includes('CORS policy'));
  });
});
