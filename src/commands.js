import { SlashCommandBuilder } from 'discord.js';

export const commands = [
  new SlashCommandBuilder()
    .setName('aequitas')
    .setDescription('Análise imparcial e consultiva de cenas de roleplay.')
    .addSubcommand((subcommand) => subcommand
      .setName('analisar')
      .setDescription('Analisa duas ações à luz do contexto e das regras do servidor.')
      .addStringOption((option) => option
        .setName('contexto')
        .setDescription('Situação anterior, distâncias, condições e informações conhecidas.')
        .setMaxLength(1400)
        .setRequired(true))
      .addStringOption((option) => option
        .setName('acao_1')
        .setDescription('Ação do primeiro personagem; descreva tentativa e limites.')
        .setMaxLength(1400)
        .setRequired(true))
      .addStringOption((option) => option
        .setName('acao_2')
        .setDescription('Ação do segundo personagem; descreva tentativa e limites.')
        .setMaxLength(1400)
        .setRequired(true))
      .addStringOption((option) => option
        .setName('adicional')
        .setDescription('Habilidades, limitações, ordem temporal ou detalhes relevantes.')
        .setMaxLength(800)
        .setRequired(false)))
    .addSubcommand((subcommand) => subcommand
      .setName('regras')
      .setDescription('Consulta ou configura as regras de RP específicas deste servidor.')
      .addStringOption((option) => option
        .setName('texto')
        .setDescription('Regras da comunidade e do sistema (substitui as regras atuais).')
        .setMaxLength(3500)
        .setRequired(false))
      .addBooleanOption((option) => option
        .setName('limpar')
        .setDescription('Remove as regras personalizadas e volta às orientações gerais.')
        .setRequired(false)))
    .addSubcommand((subcommand) => subcommand
      .setName('ajuda')
      .setDescription('Mostra como usar o Aequitas e os critérios da análise.')),
].map((command) => command.toJSON());
