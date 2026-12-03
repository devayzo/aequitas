import { createSystemPrompt, validateAssessment } from './assessment.js';
import { getAiConfig } from './config.js';

const REQUEST_TIMEOUT_MS = 45_000;

export async function analyzeScene(input, env = process.env) {
  const { apiKey, baseUrl, model } = getAiConfig(env);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response;
  try {
    response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_tokens: 1100,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: createSystemPrompt(input.serverRules) },
          {
            role: 'user',
            content: [
              `CONTEXTO DA CENA:\n${input.context}`,
              `AÇÃO DO(A) JOGADOR(A) 1:\n${input.actionOne}`,
              `AÇÃO DO(A) JOGADOR(A) 2:\n${input.actionTwo}`,
              input.additionalContext ? `INFORMAÇÕES ADICIONAIS:\n${input.additionalContext}` : '',
            ].filter(Boolean).join('\n\n'),
          },
        ],
      }),
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('A análise excedeu o tempo limite. Tente novamente em alguns instantes.');
    }
    throw new Error(`Não foi possível conectar ao serviço de IA: ${error.message}`);
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    const detail = (await response.text()).slice(0, 300);
    throw new Error(`O serviço de IA respondeu com HTTP ${response.status}: ${detail}`);
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error('O serviço de IA retornou uma resposta que não é JSON válido.');
  }

  const content = payload?.choices?.[0]?.message?.content;
  if (typeof content !== 'string' || !content.trim()) {
    throw new Error('O serviço de IA não retornou conteúdo para a análise.');
  }

  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error('O serviço de IA retornou uma análise fora do formato JSON esperado.');
  }

  return validateAssessment(parsed);
}
