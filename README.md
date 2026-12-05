# ⚖️ AEQUITAS

<p align="center">
  <strong>Logic over length.</strong><br>
  Arbitragem narrativa assistida por IA para comunidades de roleplay no Discord.
</p>

<p align="center">
  <em>Analise ações. Considere o contexto. Preserve a liberdade narrativa.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-20.6%2B-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js 20.6 ou superior">
  <img src="https://img.shields.io/badge/Discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord.js v14">
  <img src="https://img.shields.io/badge/IA-Chat_Completions-8A63D2?style=for-the-badge" alt="API compatível com Chat Completions">
</p>

<p align="center">
  <sub>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</sub>
</p>

---

## 🧭 Sobre o projeto

O **AEQUITAS** é um bot para Discord que auxilia jogadores e moderadores na interpretação de cenas de roleplay (RP), especialmente em situações de combate e interação entre personagens.

A partir do contexto da cena, das ações dos participantes e das regras específicas do servidor, o bot produz uma análise fundamentada sobre a plausibilidade dos acontecimentos. Ele considera fatores como coerência narrativa, capacidades e limitações dos personagens, alcance, velocidade, tempo de reação, sequência de ações e consequências possíveis.

A proposta não é decidir quem vence uma disputa nem substituir a moderação. O AEQUITAS funciona como uma **ferramenta consultiva**: organiza os argumentos, aponta inconsistências, reconhece ambiguidades e apresenta interpretações alternativas para ajudar os envolvidos a chegar a uma resolução.

> ⚖️ **Escrever mais não significa estar mais certo.** O que importa é a lógica por trás da ação.

## 🏛️ Princípios

O AEQUITAS foi concebido em torno de alguns princípios fundamentais:

- **Imparcialidade:** os mesmos critérios devem ser aplicados às ações de todos os participantes, independentemente de quem tenha vantagem na situação.
- **Coerência acima da extensão:** tamanho, eloquência e quantidade de linhas não são critérios de mérito.
- **Contexto em primeiro lugar:** regras do servidor, capacidades, limitações e acontecimentos anteriores devem orientar a análise.
- **Tentativa não é resultado:** declarar a intenção de acertar, esquivar ou enganar não significa que o personagem necessariamente conseguiu.
- **Liberdade narrativa:** o bot não deve controlar personagens de outros jogadores nem impor consequências que ainda dependam de uma interação.
- **Transparência sobre incertezas:** quando faltarem informações ou houver mais de uma interpretação plausível, isso deve ser explicitado.
- **Decisão humana:** jogadores e moderadores mantêm a palavra final e podem contestar o parecer.

## ✨ Funcionalidades

### 🔍 Análise de cenas

O comando de análise recebe:

- **Contexto:** situação anterior, posicionamento, distâncias, condições e informações conhecidas pelos personagens.
- **Ação do primeiro jogador:** tentativa, movimentação, estratégia ou reação descrita.
- **Ação do segundo jogador:** ação que será considerada na mesma situação.
- **Informações adicionais (opcional):** habilidades, limitações, regras ou detalhes relevantes que não estejam contemplados nos campos anteriores.

A resposta é apresentada em um embed no Discord, com:

- **Parecer provisório:** sugestão de desfecho, sem caráter definitivo.
- **Leitura da cena:** interpretação da sequência de acontecimentos.
- **Fatores considerados:** elementos que sustentam a análise.
- **Possíveis inconsistências:** contradições ou problemas identificados nas ações.
- **Outras leituras plausíveis:** interpretações alternativas quando aplicáveis.
- **Confiança da análise:** indicação qualitativa — baixa, moderada ou alta.
- **Ressalva:** limitações, ambiguidades ou informações que ainda seriam necessárias.

### ⚙️ Regras personalizadas por servidor

Cada comunidade pode fornecer suas próprias regras para orientar as análises. Isso permite que o AEQUITAS considere sistemas de poderes, convenções narrativas e particularidades que variam entre servidores.

As regras podem ser consultadas, substituídas ou removidas por membros com a permissão **Gerenciar servidor**. O limite atual é de 3.500 caracteres.

As configurações são armazenadas localmente em `data/guild-settings.json`, separadas por servidor.

### 🧠 Critérios narrativos

A análise considera, entre outros aspectos:

| Critério | O que é observado |
| --- | --- |
| Coerência | Compatibilidade da ação com o contexto estabelecido |
| Capacidades e limitações | O que cada personagem pode ou não realizar |
| Alcance e posicionamento | Distância, área de efeito e possibilidade de interação |
| Tempo e reação | Ordem dos acontecimentos e tempo disponível para responder |
| Continuidade | Compatibilidade com ações e consequências anteriores |
| Metagaming | Uso de informações que o personagem não poderia conhecer |
| Godmodding e auto-hit | Imposição indevida de ações, acertos ou consequências sobre outro personagem |
| Powergaming | Uso desproporcional de capacidades ou sequências que ignoram limitações |

Esses conceitos não devem ser aplicados automaticamente. Uma ação pode ser legítima em sua intenção e, ao mesmo tempo, conter uma consequência contestável ou uma imposição narrativa. O objetivo é identificar precisamente o problema, sem invalidar desnecessariamente toda a ação ou presumir má-fé.

## 🤖 Comandos

Todos os comandos estão agrupados em `/aequitas`.

| Comando | Descrição |
| --- | --- |
| `/aequitas analisar` | Analisa duas ações considerando o contexto e as regras do servidor. |
| `/aequitas regras` | Consulta as regras personalizadas do servidor. |
| `/aequitas regras texto:<regras>` | Define ou substitui as regras personalizadas. Requer **Gerenciar servidor**. |
| `/aequitas regras limpar:true` | Remove as regras personalizadas. Requer **Gerenciar servidor**. |
| `/aequitas ajuda` | Exibe orientações de uso e critérios de análise. |

### 📏 Limites dos campos

O Discord impõe limites de caracteres aos campos utilizados pelo comando de análise:

| Campo | Limite |
| --- | ---: |
| Contexto | 1.400 caracteres |
| Ação 1 | 1.400 caracteres |
| Ação 2 | 1.400 caracteres |
| Informações adicionais | 800 caracteres |
| Regras personalizadas | 3.500 caracteres |

### 💬 Exemplo de utilização

Imagine uma cena em que um personagem tenta atingir o adversário com um golpe corpo a corpo, enquanto o outro descreve uma tentativa de esquiva.

No comando `/aequitas analisar`, informe:

- **Contexto:** distância entre os personagens, posicionamento, condições da cena e acontecimentos anteriores.
- **Ação 1:** descrição do golpe, incluindo sua execução e limitações.
- **Ação 2:** descrição da esquiva, incluindo o movimento e o espaço disponível.
- **Adicional:** velocidades, habilidades ou regras específicas relevantes para a interação.

O AEQUITAS avaliará a plausibilidade das duas ações e apresentará um parecer sobre o que pode acontecer, sem presumir que o golpe acertou ou que a esquiva foi bem-sucedida apenas porque um dos jogadores declarou esse resultado.

## 🚀 Instalação

### 📋 Requisitos

- [Node.js](https://nodejs.org/) **20.6.0 ou superior**.
- Uma aplicação e um bot criados no [Discord Developer Portal](https://discord.com/developers/applications).
- Uma chave de API de um provedor compatível com o formato de Chat Completions utilizado pelo projeto.
- Git (opcional, para clonar o repositório).

### 1. Clone o repositório

```bash
git clone https://github.com/devayzo/aequitas.git
cd aequitas
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie uma cópia do arquivo de exemplo:

```bash
cp .env.example .env
```

No Windows, você também pode copiar o arquivo manualmente:

```powershell
Copy-Item .env.example .env
```

Edite o arquivo `.env` com as credenciais e configurações necessárias:

```env
DISCORD_TOKEN=seu_token_do_bot
APPLICATION_ID=id_da_aplicacao

# Opcional: servidor de teste para registrar comandos
GUILD_ID=

AI_API_KEY=sua_chave_de_api
AI_BASE_URL=
AI_MODEL=
```

Consulte a seção [Configuração](#configuração) para entender cada variável.

### 4. Registre os comandos

```bash
npm run deploy
```

Se `GUILD_ID` estiver definido, os comandos serão registrados somente no servidor indicado, o que é recomendado durante o desenvolvimento.

Sem essa variável, os comandos serão registrados globalmente. A propagação dos comandos globais pode levar algum tempo.

### 5. Inicie o bot

```bash
npm start
```

Após a inicialização, o AEQUITAS deverá aparecer online no Discord.

### 6. Convide o bot para o servidor

No Discord Developer Portal, gere um link de instalação para sua aplicação com os escopos:

- `bot`
- `applications.commands`

Conceda as permissões necessárias para visualizar os canais em que será utilizado, enviar mensagens e incorporar links (embeds). As permissões efetivas também dependem das configurações de cada canal.

## 🔧 Configuração

O AEQUITAS utiliza variáveis de ambiente para conectar-se ao Discord e ao provedor de IA.

| Variável | Obrigatória | Padrão / finalidade |
| --- | :---: | --- |
| `DISCORD_TOKEN` | Sim | Token de autenticação do bot no Discord. |
| `APPLICATION_ID` | Sim | ID da aplicação no Discord Developer Portal. |
| `GUILD_ID` | Não | ID de um servidor para registro de comandos durante testes. |
| `AI_API_KEY` | Sim para análises | Chave de API do provedor de IA. |
| `AI_BASE_URL` | Não | `https://api.openai.com/v1` |
| `AI_MODEL` | Não | `gpt-4o-mini` |

### 🌐 Provedores de IA

Por padrão, o projeto utiliza a API da OpenAI. Também é possível configurar outro serviço que implemente o formato compatível utilizado pelo bot.

Para isso, defina:

- `AI_BASE_URL`: endereço-base da API, sem a barra final.
- `AI_MODEL`: identificador do modelo desejado.
- `AI_API_KEY`: chave de autenticação correspondente.

O serviço precisa aceitar requisições para `POST /chat/completions`, autenticação Bearer, o formato de mensagens de Chat Completions e o parâmetro `response_format: { "type": "json_object" }`.

A compatibilidade depende da implementação do provedor. Nem todo serviço que oferece uma API semelhante aceita necessariamente todos esses parâmetros.

## 🔒 Privacidade e armazenamento

É importante entender como os dados são tratados:

- O contexto, as ações e as informações adicionais enviados para análise são encaminhados ao provedor de IA configurado pelo responsável pela hospedagem.
- O resultado da análise é publicado no canal em que o comando foi utilizado, ficando visível para quem tiver acesso àquela conversa.
- O bot não persiste o conteúdo das ações enviadas para análise.
- As regras personalizadas dos servidores são armazenadas localmente em `data/guild-settings.json`.
- As práticas de retenção, processamento e uso dos dados enviados dependem do provedor de IA, de suas políticas e da conta utilizada.

> 🔐 **Atenção:** não envie informações privadas ou conteúdo que não deva ser compartilhado com o provedor de IA ou com os participantes que podem visualizar o canal.

Mantenha o arquivo `.env` fora do controle de versão. Nunca publique tokens do Discord ou chaves de API.

## ⚠️ Limitações conhecidas

O AEQUITAS é uma ferramenta de apoio baseada em IA e, portanto, não oferece garantia de interpretação perfeita.

Entre as limitações que devem ser consideradas:

- **Ambiguidade narrativa:** uma descrição pode admitir mais de uma interpretação razoável.
- **Contexto incompleto:** informações omitidas podem alterar significativamente a avaliação.
- **Interpretação equivocada:** o modelo pode compreender incorretamente uma habilidade, regra ou sequência de ações.
- **Sistemas personalizados:** regras complexas ou mal documentadas podem não ser interpretadas como seus criadores pretendiam.
- **Confiança estimada:** o nível de confiança é uma avaliação qualitativa produzida pelo modelo, não uma medida estatística de precisão.
- **Dependência externa:** a análise exige conexão com o provedor de IA e pode falhar por indisponibilidade, configuração incorreta ou limites do serviço.

> 💡 **Lembre-se:** o parecer deve ser tratado como uma contribuição para a discussão, não como uma sentença. Jogadores e moderadores podem solicitar esclarecimentos, contestar premissas e decidir o resultado final.

## 🛠️ Desenvolvimento

O projeto utiliza JavaScript com módulos ES, [Node.js](https://nodejs.org/) e [discord.js](https://discord.js.org/).

### 📦 Scripts disponíveis

| Comando | Função |
| --- | --- |
| `npm start` | Inicia o bot. |
| `npm run deploy` | Registra ou atualiza os comandos de aplicação no Discord. |
| `npm test` | Executa os testes automatizados com o test runner nativo do Node.js. |

### 🗂️ Estrutura principal

```text
aequitas/
├── data/
│   └── guild-settings.json   # Configurações locais dos servidores
├── src/
│   ├── ai.js                 # Comunicação com o provedor de IA
│   ├── assessment.js         # Critérios, validação e apresentação da análise
│   ├── bot.js                # Inicialização e eventos do Discord
│   ├── commands.js           # Definição dos comandos
│   ├── config.js             # Leitura e validação das configurações
│   ├── deploy-commands.js    # Registro dos comandos
│   └── storage.js            # Armazenamento das regras por servidor
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## 🤝 Contribuição

Sugestões, relatos de problemas e melhorias são bem-vindos.

1. Faça um fork do repositório.
2. Crie uma branch para sua alteração.
3. Implemente e teste as mudanças.
4. Abra um Pull Request descrevendo o que foi alterado e o motivo.

Ao propor mudanças nos critérios de análise, preserve os princípios centrais do projeto: imparcialidade, coerência contextual, distinção entre tentativa e resultado e respeito à autonomia narrativa dos participantes.

## 📄 Licença

Nenhuma licença de uso foi identificada nesta versão do repositório. Consulte o responsável pelo projeto antes de redistribuir ou incorporar o código em outros projetos.

---

<p align="center">
  <strong>⚖️ AEQUITAS</strong><br>
  <sub><em>Logic over length. Fairness through reason.</em></sub>
</p>
