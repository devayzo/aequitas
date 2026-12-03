import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeScene } from '../src/ai.js';

const expectedAssessment = {
  parecer: 'Resultado parcialmente aberto.',
  leitura: 'A defesa reduz o impacto, mas não garante evitar o golpe.',
  fatores: ['A distância reduz o tempo de reação.'],
  inconsistencias: [],
  alternativas: [],
  confianca: 'moderada',
  ressalva: 'A velocidade não foi especificada.',
};

test('sends the scene and server rules to the configured chat-completions provider', async () => {
  const originalFetch = globalThis.fetch;
  let capturedUrl;
  let capturedRequest;
  globalThis.fetch = async (url, options) => {
    capturedUrl = url;
    capturedRequest = JSON.parse(options.body);
    return {
      ok: true,
      json: async () => ({
        choices: [{ message: { content: JSON.stringify(expectedAssessment) } }],
      }),
    };
  };

  try {
    const result = await analyzeScene({
      context: 'Os personagens estão a três metros.',
      actionOne: 'Tenta atacar.',
      actionTwo: 'Tenta bloquear.',
      additionalContext: '',
      serverRules: 'Escudos bloqueiam ataques frontais.',
    }, {
      AI_API_KEY: 'test-key',
      AI_BASE_URL: 'https://ai.example/v1/',
      AI_MODEL: 'test-model',
    });

    assert.equal(capturedUrl, 'https://ai.example/v1/chat/completions');
    assert.equal(capturedRequest.model, 'test-model');
    assert.match(capturedRequest.messages[0].content, /Escudos bloqueiam ataques frontais/);
    assert.match(capturedRequest.messages[1].content, /Os personagens estão a três metros/);
    assert.deepEqual(result, expectedAssessment);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('reports provider HTTP failures without returning a success-shaped result', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => ({
    ok: false,
    status: 503,
    text: async () => 'temporarily unavailable',
  });

  try {
    await assert.rejects(
      analyzeScene({ context: 'c', actionOne: 'a', actionTwo: 'b', serverRules: '' }, {
        AI_API_KEY: 'test-key',
      }),
      /HTTP 503: temporarily unavailable/,
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
