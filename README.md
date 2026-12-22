# Company Brain

Comece com uma pergunta que sua equipe faz toda semana. O agente procura a resposta em um documento que você indicar, mostra o trecho original e organiza a base para a próxima consulta.

## Comece aqui

1. Copie as seis pastas de [skills](skills/) para `~/.codex/skills/` ou `~/.claude/skills/`. Para uma instalação só no projeto do Claude Code, use `.claude/skills/`. Guarde uma cópia de versões personalizadas antes de atualizar.
2. Abra o agente na pasta do seu projeto e selecione **Company Brain**. No Codex, use `$company-brain Executar`. No Claude Code, use `/company-brain`.
3. Diga o que quer descobrir e indique um arquivo, link ou relato. Por exemplo, “Qual foi a última decisão sobre o lançamento? A ata está neste arquivo”.

A [skill de entrada](skills/company-brain/SKILL.md) conduz as cinco etapas. Você pode ficar só com arquivos, ativar a busca automática ou incluir colegas. Acompanhe o progresso a cada etapa. Para continuar depois, abra a mesma pasta e peça “Retome o Company Brain”.

## No dia a dia

- “Quais informações estão vencidas ou se contradizem?” pede uma revisão em leitura.
- “Incorpore esta reunião” atualiza o que mudou e testa uma resposta.
- “Prepare a entrada de uma pessoa” gera um guia de acesso.
- “Teste a base” confere as respostas e mostra lacunas.

## A sequência

| Ordem | Skill | O que entrega | Pronta quando |
|---|---|---|---|
| 1 | `brain-1-banco` | O banco de memória: a pasta de Markdown com mapa, regras e as primeiras páginas, local ou em repositório privado | O mapa responde uma pergunta real |
| 2 | `brain-2-fontes` | Uma fonte por vez (reuniões, WhatsApp, CRM, e-mail, Drive, chat), com contrato | Uma pergunta que depende da fonte é respondida |
| 3 | `brain-3-stack` | Servidor de memória, banco carregado e o primeiro MCP | A IA chama o `recall` sozinha e acerta |
| 4 | `brain-4-distribuir` | Outras pessoas conectadas, com acesso só de leitura | Outra pessoa pergunta e a IA dela consulta sozinha |
| A qualquer hora | `brain-prova` | Nota, causa de cada erro, auditoria e rotina | Nota registrada, sem vazamento |

Cada skill lê e atualiza `.brain/estado.md`, dentro da pasta do brain. É por esse arquivo que uma sabe o que a outra decidiu. O agente avança sem pedir novos comandos. Os nomes da tabela também permitem chamar uma etapa isolada.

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

## Material opcional para testes

[Equipe Farol](exemplos/farol/README.md) e [guia interativo offline](exemplos/guia-interativo.html). Use uma pasta separada para demonstrações.
