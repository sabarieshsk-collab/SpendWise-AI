import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import express from 'express';
import cookieParser from 'cookie-parser';
import aiRoutes from '../src/routes/aiRoutes.js';
import { handleAIChat, analyzeSpending } from '../src/controllers/aiController.js';
import errorHandler from '../src/middleware/errorHandler.js';

test('AI Integration & Controller Test Suite (Mocked OpenRouter)', async (t) => {
  // Configurable mock OpenRouter server behavior
  let mockMode = 'success'; // 'success' | 'unauthorized' | 'ratelimit' | 'timeout'

  const mockOpenRouter = http.createServer((req, res) => {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      if (mockMode === 'unauthorized') {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: { message: 'Invalid API key', code: 401 } }));
        return;
      }
      if (mockMode === 'ratelimit') {
        res.writeHead(429, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: { message: 'Rate limit exceeded', code: 429 } }));
        return;
      }
      if (mockMode === 'timeout') {
        setTimeout(() => {
          if (!res.writableEnded) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ choices: [{ message: { content: 'Too late' } }] }));
          }
        }, 600);
        return;
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          id: 'mock-completion-1',
          choices: [{ message: { content: 'Mocked SpendWise AI insight response.' } }]
        })
      );
    });
  });

  await new Promise((r) => mockOpenRouter.listen(0, r));
  const mockPort = mockOpenRouter.address().port;

  const origBaseUrl = process.env.OPENROUTER_BASE_URL;
  const origApiKey = process.env.OPENROUTER_API_KEY;
  const origTimeout = process.env.OPENROUTER_TIMEOUT_MS;

  process.env.OPENROUTER_BASE_URL = `http://127.0.0.1:${mockPort}/api/v1`;
  process.env.OPENROUTER_API_KEY = 'sk-or-v1-mock-test-key';
  process.env.OPENROUTER_TIMEOUT_MS = '200';

  const app = express();
  app.use(express.json());
  app.use(cookieParser());

  // Protected production router
  app.use('/api/ai', aiRoutes);

  // Authenticated controller harness for unit testing controller behavior
  const attachTestUser = (req, res, next) => {
    req.user = { id: 'test-user-1', email: 'test@spendwise.ai' };
    next();
  };
  app.post('/api/ai-authed/chat', attachTestUser, handleAIChat);
  app.post('/api/ai-authed/analyze-spending', attachTestUser, analyzeSpending);
  app.use(errorHandler);

  const server = app.listen(0);
  const port = server.address().port;
  const protectedBase = `http://127.0.0.1:${port}/api/ai`;
  const chatUrl = `http://127.0.0.1:${port}/api/ai-authed/chat`;
  const analyzeUrl = `http://127.0.0.1:${port}/api/ai-authed/analyze-spending`;

  t.after(() => {
    server.close();
    mockOpenRouter.close();
    if (origBaseUrl !== undefined) process.env.OPENROUTER_BASE_URL = origBaseUrl;
    else delete process.env.OPENROUTER_BASE_URL;
    if (origApiKey !== undefined) process.env.OPENROUTER_API_KEY = origApiKey;
    else delete process.env.OPENROUTER_API_KEY;
    if (origTimeout !== undefined) process.env.OPENROUTER_TIMEOUT_MS = origTimeout;
    else delete process.env.OPENROUTER_TIMEOUT_MS;
  });

  await t.test('1. Unauthenticated requests to /api/ai/* return 401', async () => {
    for (const endpoint of ['/test', '/chat', '/analyze-spending']) {
      const res = await fetch(`${protectedBase}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'hello' })
      });
      assert.equal(res.status, 401, `${endpoint} must reject unauthenticated requests with 401`);
    }
  });

  await t.test('2. Validation: rejects missing/invalid spendingSummary and negative totalSpending with 400', async () => {
    const resNull = await fetch(analyzeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ spendingSummary: null })
    });
    assert.equal(resNull.status, 400);

    const resNeg = await fetch(analyzeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ spendingSummary: { totalSpending: -500 } })
    });
    assert.equal(resNeg.status, 400);

    const resEmptyMsg = await fetch(chatUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: '   ' })
    });
    assert.equal(resEmptyMsg.status, 400);
  });

  await t.test('3. Success: returns 200 with AI analysis for wrapped & unwrapped payloads and chat', async () => {
    mockMode = 'success';
    const testPayload = {
      period: 'November 2026',
      totalSpending: 25000,
      averageDailySpending: 1250,
      categories: [{ name: 'Food', total: 5000, percentage: 20 }]
    };

    const resWrapped = await fetch(analyzeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ spendingSummary: testPayload })
    });
    assert.equal(resWrapped.status, 200);
    const dataWrapped = await resWrapped.json();
    assert.equal(dataWrapped.success, true);
    assert.equal(dataWrapped.analysis, 'Mocked SpendWise AI insight response.');

    const resUnwrapped = await fetch(analyzeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testPayload)
    });
    assert.equal(resUnwrapped.status, 200);

    const resChat = await fetch(chatUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'How much did I spend?' })
    });
    assert.equal(resChat.status, 200);
    const dataChat = await resChat.json();
    assert.equal(dataChat.success, true);
    assert.equal(dataChat.response, 'Mocked SpendWise AI insight response.');
  });

  await t.test('4. Provider 401 & 429 failures map to 401 and 429', async () => {
    mockMode = 'unauthorized';
    const res401 = await fetch(chatUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Test auth fail' })
    });
    assert.equal(res401.status, 401);

    mockMode = 'ratelimit';
    const res429 = await fetch(analyzeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ totalSpending: 1000 })
    });
    assert.equal(res429.status, 429);
  });

  await t.test('5. Timeout: provider timeout returns 504 (never passes as 200 or 500)', async () => {
    mockMode = 'timeout';
    const resTimeout = await fetch(analyzeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ totalSpending: 1000 })
    });
    assert.equal(resTimeout.status, 504);
    const data = await resTimeout.json();
    assert.equal(data.success, false);
  });

  // Opt-in live OpenRouter integration test (only runs when RUN_LIVE_AI_TESTS=true)
  if (process.env.RUN_LIVE_AI_TESTS === 'true') {
    await t.test('6. [LIVE OPT-IN] Real OpenRouter API returns 200', async () => {
      if (origBaseUrl !== undefined) process.env.OPENROUTER_BASE_URL = origBaseUrl;
      else delete process.env.OPENROUTER_BASE_URL;
      if (origApiKey !== undefined) process.env.OPENROUTER_API_KEY = origApiKey;
      process.env.OPENROUTER_TIMEOUT_MS = '30000';

      const resLive = await fetch(chatUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Reply with OK.' })
      });
      assert.equal(resLive.status, 200, `Live OpenRouter call must return 200, got ${resLive.status}`);
    });
  }
});
