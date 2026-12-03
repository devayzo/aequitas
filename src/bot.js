import { Client, Events, GatewayIntentBits, MessageFlags } from 'discord.js';
import { analyzeScene } from './ai.js';
import { createAssessmentEmbed } from './assessment.js';
import { getDiscordConfig } from './config.js';
import { getGuildRules, MAX_RULES_LENGTH_FOR_HELP, saveGuildRules } from './storage.js';

const HELP_TEXT = [
  '**Analisar uma cena**',
  'Use `/aequitas analisar` e forneça o contexto, as duas ações e, se necessário, informações adicionais. Inclua o que cada personagem sabe, suas capacidades, limitações, distância e ordem dos acontecimentos.',
  '',
  '**Critérios**',
  'A análise considera plausibilidade, coerência, alcance, tempo de reação, habilidades e continuidade narrativa — nunca o tamanho dos textos. Também pode apontar metagaming, godmodding/autohit e ambiguidades quando houver evidência.',
  '',
  'O parecer aparece no canal. O contexto e as ações são enviados ao provedor de IA configurado pelo administrador do bot para gerar a análise.',
  '',
  '**Regras do servidor**',
  `Administradores podem consultar, substituir ou limpar as regras com \`/aequitas regras\`. Limite: ${MAX_RULES_LENGTH_FOR_HELP} caracteres.`,
  '',
  'O parecer é provisório: não determina vencedor nem substitui jogadores e moderadores. Em casos ambíguos, deve expor leituras alternativas.',
].join('\n');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Aequitas conectado como ${readyClient.user.tag}.`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand() || interaction.commandName !== 'aequitas') return;

  const subcommand = interaction.options.getSubcommand();
  try {
    if (subcommand === 'ajuda') {
      await interaction.reply({ content: HELP_TEXT, flags: MessageFlags.Ephemeral });
      return;
    }

    if (!interaction.guildId) {
      await interaction.reply({
        content: 'O Aequitas só pode ser usado dentro de um servidor.',
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    if (subcommand === 'regras') {
      const rules = interaction.options.getString('texto');
      const clearRules = interaction.options.getBoolean('limpar') ?? false;
      if (rules !== null || clearRules) {
        if (!interaction.memberPermissions?.has('ManageGuild')) {
          await interaction.reply({
            content: 'Somente membros com a permissão **Gerenciar servidor** podem alterar as regras.',
            flags: MessageFlags.Ephemeral,
          });
          return;
        }
        if (rules !== null && clearRules) {
          await interaction.reply({
            content: 'Escolha `texto` ou `limpar`, não ambos na mesma chamada.',
            flags: MessageFlags.Ephemeral,
          });
          return;
        }
        saveGuildRules(interaction.guildId, clearRules ? '' : rules);
        await interaction.reply({
          content: clearRules
            ? 'Regras personalizadas removidas. A análise usará as orientações gerais do Aequitas.'
            : 'Regras do servidor salvas e serão consideradas nas próximas análises.',
          flags: MessageFlags.Ephemeral,
        });
        return;
      }

      const currentRules = getGuildRules(interaction.guildId);
      await interaction.reply({
        content: currentRules
          ? `**Regras personalizadas atuais:**\n${currentRules}`
          : 'Este servidor ainda não configurou regras próprias. Use `/aequitas regras texto:<suas regras>` para defini-las.',
        flags: MessageFlags.Ephemeral,
        allowedMentions: { parse: [] },
      });
      return;
    }

    if (subcommand === 'analisar') {
      const context = interaction.options.getString('contexto', true);
      const actionOne = interaction.options.getString('acao_1', true);
      const actionTwo = interaction.options.getString('acao_2', true);
      const additionalContext = interaction.options.getString('adicional') || '';

      await interaction.deferReply();
      const assessment = await analyzeScene({
        context,
        actionOne,
        actionTwo,
        additionalContext,
        serverRules: getGuildRules(interaction.guildId),
      });
      await interaction.editReply({
        embeds: [createAssessmentEmbed(assessment)],
        allowedMentions: { parse: [] },
      });
      return;
    }
  } catch (error) {
    console.error(`Falha ao processar /aequitas ${subcommand}:`, error);
    const response = {
      content: `Não foi possível concluir a solicitação: ${error.message}`,
      flags: MessageFlags.Ephemeral,
      allowedMentions: { parse: [] },
    };
    if (interaction.deferred || interaction.replied) {
      await interaction.followUp(response);
    } else {
      await interaction.reply(response);
    }
  }
});

client.on(Events.Error, (error) => {
  console.error('Erro no cliente Discord:', error);
});

try {
  const { token } = getDiscordConfig();
  await client.login(token);
} catch (error) {
  console.error(`Falha ao iniciar o Aequitas: ${error.message}`);
  process.exitCode = 1;
}
