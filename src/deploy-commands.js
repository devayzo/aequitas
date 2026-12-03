import { REST, Routes } from 'discord.js';
import { commands } from './commands.js';
import { getDiscordConfig } from './config.js';

try {
  const { token, applicationId, guildId } = getDiscordConfig();
  const rest = new REST({ version: '10' }).setToken(token);
  const route = guildId
    ? Routes.applicationGuildCommands(applicationId, guildId)
    : Routes.applicationCommands(applicationId);

  await rest.put(route, { body: commands });
  console.log(guildId
    ? `Comandos do Aequitas registrados no servidor ${guildId}.`
    : 'Comandos globais do Aequitas registrados. A propagação pode levar algum tempo.');
} catch (error) {
  console.error(`Falha ao registrar os comandos: ${error.message}`);
  process.exitCode = 1;
}
