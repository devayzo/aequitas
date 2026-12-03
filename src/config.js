export function getDiscordConfig(env = process.env) {
  const token = env.DISCORD_TOKEN?.trim();
  const applicationId = env.APPLICATION_ID?.trim();

  if (!token || !applicationId) {
    throw new Error('Configure DISCORD_TOKEN e APPLICATION_ID no ambiente ou no arquivo .env.');
  }

  return {
    token,
    applicationId,
    guildId: env.GUILD_ID?.trim() || null,
  };
}

export function getAiConfig(env = process.env) {
  const apiKey = env.AI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('A análise por IA exige AI_API_KEY configurada no ambiente ou no arquivo .env.');
  }

  const baseUrl = (env.AI_BASE_URL?.trim() || 'https://api.openai.com/v1').replace(/\/+$/, '');
  let parsedBaseUrl;
  try {
    parsedBaseUrl = new URL(baseUrl);
  } catch {
    throw new Error('AI_BASE_URL precisa ser uma URL válida.');
  }

  if (!['http:', 'https:'].includes(parsedBaseUrl.protocol)) {
    throw new Error('AI_BASE_URL precisa usar HTTP ou HTTPS.');
  }

  return {
    apiKey,
    baseUrl,
    model: env.AI_MODEL?.trim() || 'gpt-4o-mini',
  };
}
