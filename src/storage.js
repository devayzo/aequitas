import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const SETTINGS_PATH = resolve('data', 'guild-settings.json');
const MAX_RULES_LENGTH = 3500;

function readSettings() {
  try {
    const parsed = JSON.parse(readFileSync(SETTINGS_PATH, 'utf8'));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('O arquivo de configurações precisa conter um objeto JSON.');
    }
    for (const [guildId, settings] of Object.entries(parsed)) {
      if (!settings || typeof settings.rules !== 'string' || settings.rules.length > MAX_RULES_LENGTH) {
        throw new Error(`Configuração inválida para o servidor ${guildId}.`);
      }
    }
    return parsed;
  } catch (error) {
    if (error.code === 'ENOENT') return {};
    throw new Error(`Não foi possível carregar ${SETTINGS_PATH}: ${error.message}`);
  }
}

const settings = readSettings();

export function getGuildRules(guildId) {
  return settings[guildId]?.rules || '';
}

export function saveGuildRules(guildId, rules) {
  const trimmedRules = rules.trim();
  if (trimmedRules.length > MAX_RULES_LENGTH) {
    throw new Error(`As regras podem ter no máximo ${MAX_RULES_LENGTH} caracteres.`);
  }

  if (trimmedRules) settings[guildId] = { rules: trimmedRules };
  else delete settings[guildId];

  mkdirSync(dirname(SETTINGS_PATH), { recursive: true });
  const temporaryPath = `${SETTINGS_PATH}.${process.pid}.tmp`;
  writeFileSync(temporaryPath, `${JSON.stringify(settings, null, 2)}\n`, 'utf8');
  renameSync(temporaryPath, SETTINGS_PATH);
}

export const MAX_RULES_LENGTH_FOR_HELP = MAX_RULES_LENGTH;
