# Aequitas

Bot de Discord para apoiar a arbitragem de cenas de roleplay. O Aequitas apresenta uma análise fundamentada e provisória; não escolhe um vencedor, não controla personagens de outros jogadores e deixa explícitas incertezas e interpretações alternativas. O tamanho ou a eloquência das ações não contam como mérito.

## Requisitos

- Node.js 20.6 ou superior
- Uma aplicação e um bot criados no [Discord Developer Portal](https://discord.com/developers/applications)
- Uma chave de API de um serviço compatível com a API de chat completions da OpenAI

## Instalação e configuração

1. Instale as dependências: `npm install`.
2. Copie `.env.example` para `.env` e preencha `DISCORD_TOKEN`, `APPLICATION_ID` e `AI_API_KEY`.
3. Convide o bot para o servidor com os escopos `bot` e `applications.commands`. O bot precisa da permissão de enviar mensagens e incorporar links.
4. Opcionalmente, defina `GUILD_ID` para registrar comandos apenas em um servidor de teste.
5. Registre os comandos com `npm run deploy`.
6. Inicie o bot com `npm start`.

Sem `GUILD_ID`, os comandos são registrados globalmente e podem levar algum tempo para aparecer. Não compartilhe nem faça commit do arquivo `.env`.

## Provedor de IA

`AI_BASE_URL` é opcional e assume `https://api.openai.com/v1`; `AI_MODEL` assume `gpt-4o-mini`. Configure ambos para usar outro serviço compatível. O bot exige que o serviço aceite `POST /chat/completions`, `response_format: { "type": "json_object" }` e o formato padrão de resposta de chat completions. A análise falha com uma mensagem explícita se a chave ou o serviço não estiver disponível.

## Comandos

- `/aequitas analisar contexto acao_1 acao_2 adicional`: avalia duas ações com até 1.400 caracteres cada para o contexto e as ações, e 800 para informações adicionais.
- `/aequitas regras`: mostra as regras personalizadas do servidor.
- `/aequitas regras texto`: substitui as regras personalizadas; requer a permissão **Gerenciar servidor**. Limite de 3.500 caracteres.
- `/aequitas regras limpar:true`: remove as regras personalizadas; requer **Gerenciar servidor**.
- `/aequitas ajuda`: mostra orientações de uso.

As regras ficam em `data/guild-settings.json`, ignorado pelo Git. Configure apenas regras relevantes à comunidade e ao sistema de RP.

## Dados e privacidade

O contexto e as ações enviados em `/aequitas analisar` são encaminhados ao provedor de IA definido por quem hospeda o bot. A resposta é publicada no canal para que os participantes possam consultá-la; não use o comando para conteúdo que não deve ser compartilhado com o servidor ou com esse provedor. O bot não persiste as ações, mas as práticas de retenção do provedor dependem do serviço e da conta configurados.

## Princípios de análise

O prompt instrui o modelo a avaliar contexto, capacidades, limitações, alcance, tempo, sequência e continuidade; distinguir tentativa de resultado garantido; apontar metagaming quando um personagem usa conhecimento que não poderia ter; e identificar godmodding/autohit sem presumir má-fé. A IA deve declarar lacunas, oferecer leituras alternativas e não tratar seu parecer como decisão final. Jogadores e moderadores mantêm a palavra final.

## Desenvolvimento

- `npm test`: executa os testes unitários integrados do Node.js.
- `npm run deploy`: atualiza os comandos de aplicação do Discord.

A estrutura segue o fluxo de comandos de aplicação do Discord.js: [guia de comandos da documentação discord.js](https://discordjs.guide/legacy/app-commands/).
