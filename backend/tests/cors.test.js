import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import errorHandler from '../src/middleware/errorHandler.js';
import authRoutes from '../src/routes/authRoutes.js';
import financeRoutes from '../src/routes/financeRoutes.js';

const buildCorsAllowlist = (frontendOrigin, allowedOriginsEnv, nodeEnv = 'development') => {
  const raw = [frontendOrigin, allowedOriginsEnv].filter(Boolean).join(',');
  const list = raw
    .split(',')
    .map((o) => o.trim().replace(/\/$/, ''))
    .filter(Boolean);
  if (nodeEnv !== 'production') {
    for (const devOrigin of [
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      'http://localhost:5173',
      'http://127.0.0.1:5173',
    ]) {
      if (!list.includes(devOrigin)) {
        list.push(devOrigin);
      }
    }
  }
  return Array.from(new Set(list.length > 0 ? list : ['http://localhost:3000']));
};

test('CORS Origin Enforcement & Preflight Test Suite', async (t) => {
  const allowedOrigins = buildCorsAllowlist(
    'https://spend-wise-ai-phi.vercel.app',
    '',
    'development'
  );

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
      methods: ['GET', 'POST', 'PUT', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true
    })
  );
  app.use(express.json());
  app.use(cookieParser());
  app.get('/api/health', (req, res) => res.status(200).json({ status: 'ok' }));
  app.use('/api/auth', authRoutes);
  app.use('/api/finance', financeRoutes);
  app.use(errorHandler);

  const server = app.listen(0);
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;

  t.after(() => server.close());

  await t.test('Allows production Vercel origin with 200 and Access-Control-Allow-Credentials', async () => {
    const res = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: 'https://spend-wise-ai-phi.vercel.app' }
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('access-control-allow-origin'), 'https://spend-wise-ai-phi.vercel.app');
    assert.equal(res.headers.get('access-control-allow-credentials'), 'true');
  });

  await t.test('Allows local dev http://localhost:3000 with 200 and Access-Control-Allow-Credentials', async () => {
    const res = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: 'http://localhost:3000' }
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('access-control-allow-origin'), 'http://localhost:3000');
    assert.equal(res.headers.get('access-control-allow-credentials'), 'true');
  });

  await t.test('Handles CORS preflight OPTIONS for both Vercel and localhost:3000', async () => {
    for (const origin of ['https://spend-wise-ai-phi.vercel.app', 'http://localhost:3000']) {
      const res = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'OPTIONS',
        headers: {
          Origin: origin,
          'Access-Control-Request-Method': 'POST',
          'Access-Control-Request-Headers': 'Content-Type'
        }
      });
      assert.ok(res.status === 204 || res.status === 200, `Expected 204/200 preflight for ${origin}, got ${res.status}`);
      assert.equal(res.headers.get('access-control-allow-origin'), origin);
      assert.equal(res.headers.get('access-control-allow-credentials'), 'true');
    }
  });

  await t.test('Credentialed POST /api/auth/login from http://localhost:3000 includes CORS headers', async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: {
        Origin: 'http://localhost:3000',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email: 'test@spendwise.ai', password: 'Password123!' })
    });
    assert.equal(res.headers.get('access-control-allow-origin'), 'http://localhost:3000');
    assert.equal(res.headers.get('access-control-allow-credentials'), 'true');
  });

  await t.test('Rejects disallowed origin with HTTP 403', async () => {
    const res = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: 'https://evil-attacker.example.com' }
    });
    assert.equal(res.status, 403);
    const data = await res.json();
    assert.equal(data.success, false);
    assert.ok(data.error.includes('CORS policy'));
  });

  await t.test('Allows PUT /api/finance preflight and requests from local dev origins (reaches auth 401, not CORS 403)', async () => {
    const devOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:5173'];
    for (const origin of devOrigins) {
      const preflight = await fetch(`${baseUrl}/api/finance`, {
        method: 'OPTIONS',
        headers: {
          Origin: origin,
          'Access-Control-Request-Method': 'PUT',
          'Access-Control-Request-Headers': 'Content-Type'
        }
      });
      assert.ok(preflight.status === 204 || preflight.status === 200);
      assert.equal(preflight.headers.get('access-control-allow-origin'), origin);
      assert.equal(preflight.headers.get('access-control-allow-credentials'), 'true');

      const putRes = await fetch(`${baseUrl}/api/finance`, {
        method: 'PUT',
        headers: {
          Origin: origin,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ transactions: [] })
      });
      assert.equal(putRes.status, 401, `Expected 401 auth rejection (not 403 CORS) for ${origin}`);
    }
  });
});
