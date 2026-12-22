# Company Brain em cinco skills

Um conjunto de skills que guia a montagem da memória de uma empresa ou de um time, passo a passo. No fim, a IA de cada pessoa está ligada à memória por MCP e consulta com `recall` antes de responder, sem ninguém pedir.

## Experimente com a Equipe Farol

Você confirmaria 16 lojas se a norma só aprovasse 12? Abra o [exemplo fictício](exemplos/farol/README.md) e siga a resposta até a fonte. Para experimentar as 20 perguntas e montar seu plano, baixe o [guia interativo](exemplos/guia-interativo.html) e abra o HTML no navegador. Ele funciona offline. Baixe o plano antes de fechar a aba.

Com as skills instaladas, peça “Quero conhecer o Company Brain com um exemplo fictício do início ao fim”. O agente demonstra o uso dos arquivos e simula o acesso da equipe. Para usar documentos reais, abra uma pasta nova e indique uma pergunta que sua equipe precisa responder. A cada etapa, o agente atualiza o guia da base e explica as escolhas antes de pedir acesso ou instalar serviços.

## A sequência

| Ordem | Skill | O que entrega | Pronta quando |
|---|---|---|---|
| 1 | `brain-1-banco` | O banco de memória: a pasta de Markdown com mapa, regras e as primeiras páginas, publicada num repositório privado (o GitHub é a sugestão) | O mapa responde uma pergunta real |
| 2 | `brain-2-fontes` | Uma fonte por vez (reuniões, WhatsApp, CRM, e-mail, Drive, chat), com contrato | Uma pergunta que depende da fonte é respondida |
| 3 | `brain-3-stack` | Servidor de memória, banco carregado e o primeiro MCP | A IA chama o `recall` sozinha e acerta |
| 4 | `brain-4-distribuir` | Outras pessoas conectadas, com acesso só de leitura | Outra pessoa pergunta e a IA dela consulta sozinha |
| A qualquer hora | `brain-prova` | Nota, causa de cada erro, auditoria e rotina | Nota registrada, sem vazamento |

Cada skill lê e atualiza `.brain/estado.md`, dentro da pasta do brain. É por esse arquivo que uma sabe o que a outra decidiu. Cada uma termina dizendo qual é o próximo comando.

## Como instalar

Copie as cinco pastas de `skills/` para a pasta de skills do seu agente:

- Claude Code, para você: `~/.claude/skills/`
- Claude Code, para um projeto: `.claude/skills/` na raiz do projeto
- Codex: `~/.codex/skills/`

Depois abra o agente na pasta onde a memória vai morar e chame a primeira:

```
/brain-1-banco
```

## O que você precisa ter

| Etapa | Precisa de |
|---|---|
| 1 e 2 | Um agente com acesso a arquivos. Git ajuda, mas não é obrigatório |
| 2, automatizada | Conectores no agente, ou alguém técnico |
| 3 | Conta no serviço de memória, ou Docker e uma chave de modelo de linguagem |
| 4 | O servidor de memória alcançável pelas outras pessoas, com autenticação |
| Prova | Node, para o script de conferência. Sem Node, o agente confere lendo |

## O que estas skills não fazem

- Não decidem o que é verdade. Quem decide é o dono do conteúdo.
- Não trazem salário, saúde, senha, material jurídico sigiloso nem conversa pessoal.
- Não ligam captura de WhatsApp no seu número pessoal nem no número principal da empresa. A captura diária usa sempre um número dedicado.
- Não substituem a conversa com o jurídico sobre dados pessoais.

## Estado dos testes

Leia `TESTES.md` para saber o que foi executado e o que ainda não foi.
