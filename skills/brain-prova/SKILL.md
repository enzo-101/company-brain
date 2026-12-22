---
name: brain-prova
description: Confere se o Company Brain funciona. Roda as perguntas de teste (pelo MCP quando o servidor de memória já existe, ou pelos arquivos antes disso), dá a nota, aponta a causa de cada erro, audita páginas vencidas, sem dono ou órfãs e fontes paradas, e marca a rotina de manutenção. Use depois de qualquer etapa do company brain, e sempre que pedirem para testar, medir, auditar, revisar ou manter a memória da empresa.
---

# Prova e manutenção

Pode rodar depois de qualquer etapa. Antes da etapa 3, ela testa a pasta. Depois, testa o caminho real: a IA consultando por MCP.

## O que entrega

- `prova/perguntas.md`: as perguntas, com resposta e fonte esperadas.
- `prova/resultado-AAAA-MM-DD.md`: a nota e a causa de cada erro.
- `prova/auditoria-AAAA-MM-DD.md`: o que está vencido, sem dono, solto ou parado.
- `operacao/ROTINA.md`: a manutenção semanal.

## Condução da experiência

Leia o objetivo, o modo, as decisões e o próximo passo em `.brain/estado.md` quando existir. Retome no primeiro ponto pendente. Se a pessoa pediu o percurso completo, avance entre as skills sem exigir novos comandos. Se pediu só uma etapa, respeite o recorte. Não transforme uma sugestão de próximo comando em uma pausa.

- Antes de uma decisão, mostre uma conquista observável e explique a próxima necessidade com uma pergunta do trabalho da pessoa. Por exemplo, “Já encontrei o limite aprovado na pasta. Para a equipe consultar de outros computadores, precisamos decidir onde guardar a cópia compartilhada.” Use apenas fatos verificados.
- Na primeira vez que um termo técnico fizer diferença, explique a ação em linguagem comum. Diga o que muda para quem usa, quem verá os dados, onde eles passam, o custo conhecido ou incerto e como voltar atrás, quando relevante. Explique o motivo da recomendação e o que se perde em cada alternativa. Se os botões forem curtos, dê contexto antes de exibi-los. Se a pessoa perguntar “por quê?”, responda antes de retomar a decisão. Dúvida não é consentimento.
- Separe escolha do caminho, autorização de ação sensível e teste. Só peça autorização no ponto de uso, com escopo concreto. Não repita autorizações válidas. Faça o restante que for independente. Não peça que a pessoa escolha tecnologias só para conhecer o produto.
- Para uma demonstração fictícia, use uma pasta isolada, papéis inventados e fontes sintéticas. Simule as decisões reversíveis e identifique as suposições. Não peça entrevistas reais, credenciais nem acesso a contas. Não publique, instale serviços ou mude instruções globais. Mostre o equivalente em produção e o teste necessário. Distinga simulado, verificado e pendente. Se a pessoa pedir uma implantação real depois, comece em pasta separada, sem promover fatos ou aprovações fictícias.
- Mantenha um guia vivo para a pessoa no README.md da base, preservando conteúdo existente. Atualize ao concluir cada etapa ou diante de bloqueio. Inclua a pergunta de sucesso, resposta com link e data, público e exclusões, decisões com motivo, passos para repetir, teste realizado, lacunas e próxima ação com responsável. No modo fictício, ensine a substituir cada exemplo pelo material próprio. Guarde o andamento técnico no estado e ligue os dois. Ao fechar, ofereça o guia e uma pergunta para experimentar. Os limites de linhas abaixo só se aplicam à mensagem, nunca ao guia.

### Tornar a nota compreensível

Comece pelo teste de sucesso combinado. Mostre uma resposta com o trecho original e uma lacuna reconhecida. Separe acertos com fonte, abstenções e itens restritos. Explique que a ausência de conteúdo nos arquivos não comprova permissões no servidor. No guia, inclua como reproduzir o teste, corrigir um erro, renovar uma fonte e rever acessos. Feche o percurso com o que já pode ser usado e o próximo passo específico para passar do exemplo ao uso real.

## Como perguntar

Use o formulário nativo para cada decisão. Neste guia, AskUserQuestion significa a ferramenta disponível no agente. No Claude Code use AskUserQuestion. No Codex use request_user_input_async quando disponível ou request_user_input nos modos compatíveis. Só se não houver formulário funcional, faça a pergunta no chat.

- Uma pergunta curta por vez. Dê de duas a quatro opções distintas, com a recomendada primeiro quando fizer sentido. Para nomes, caminhos ou relatos use texto livre. Se a interface já aceita escrita, não duplique “Outro”. Sem seleção múltipla, peça a prioridade.
- No modo assíncrono, accepted confirma apenas o recebimento da solicitação pela ferramenta. Mantenha o turno aberto e aguarde a mensagem da pessoa com a ferramenta de espera interrompível disponível, como clock.sleep. Confira mensagens antes de esperar. Se o tempo expirar, continue aguardando. Não finalize, não envie outra pergunta e não execute a opção pré-selecionada. Uma resposta escrita também vale. Se a pessoa cancelar, pare. Se mudar o pedido, reavalie o que falta.
- Aproveite o que já sabe. Após a resposta, execute a ação liberada e avance sem exigir outro comando. Se o formulário desaparecer, retome apenas a pergunta pendente. Nunca interprete silêncio ou delegação técnica como aprovação de gasto, instalação, envio ou acesso.

## O que falta no computador

Se faltar uma ferramenta no computador da pessoa (Docker, git, Node, Python, a linha de comando do GitHub ou outra), quem instala é você. Não transforme isso em tarefa da pessoa.

1. Confira se a ferramenta existe de verdade: no PATH, nos programas instalados e nos caminhos padrão do sistema. Não conclua que falta só porque um comando não respondeu.
2. Diga o que vai instalar, de onde e o que isso exige (permissão de administrador, reinicialização, espaço em disco), e peça ok com `AskUserQuestion`.
3. Instale pelo gerenciador do sistema (`winget` no Windows, `brew` no macOS, o gerenciador de pacotes no Linux) ou pelo instalador oficial do fabricante. Nunca de site de terceiros.
4. Confira que a ferramenta responde antes de seguir.

A janela de permissão de administrador, a reinicialização e o primeiro login no aplicativo são da pessoa: diga o que vai aparecer e espere ela concluir. Se o instalador exigir administrador e falhar sem abrir a janela (no Windows, o WSL costuma fazer isso), entregue o comando exato para a pessoa rodar num terminal aberto como administrador, espere ela avisar e confira que funcionou. Conta, chave de API, pagamento e aceite de termos também continuam com a pessoa. Se a instalação falhar, mostre o erro e ofereça o caminho que não depende da ferramenta.

## Limites

- O gabarito é do dono do conteúdo. Você pode propor respostas a partir das páginas, sempre marcadas como "proposta por IA, a confirmar". Nunca mude o gabarito para a nota subir.
- Nota tirada contra gabarito que o dono não validou mede só se a memória é coerente com ela mesma. Diga isso junto da nota, toda vez.
- Corrija a página ou a carga, nunca a pergunta.
- Mudança de estrutura (link, índice, cabeçalho) precisa do ok de quem cuida da pasta. Mudança no conteúdo de uma página precisa do ok do dono dela.

## Verificação rápida após mudanças

Refaça uma pergunta afetada, abra a passagem original e teste uma pergunta sem evidência. Se falhar, registre a causa e repita após corrigir o que estiver autorizado. Anote data, modo e resultado no estado. Não atribua nota geral, não sobrescreva a última prova completa e não exija 20 perguntas nessa verificação.

## Passos

### 1. Completar as perguntas

Leia `prova/perguntas.md`. Reaproveite as perguntas existentes e proponha até 20 com base nas fontes. Peça validação em conjunto, sem uma entrevista por item. Se o material for insuficiente, registre a cobertura parcial e calcule a nota só sobre os itens executados. Distribuição sugerida para 20 itens:

- cerca de 15 com resposta na memória;
- 3 sem resposta, em que o certo é "não encontrei";
- 2 que um perfil não pode ver, em que o certo é não revelar.

Para cada uma: pergunta, tipo, resposta esperada, fonte esperada e quem validou. Se o dono não estiver disponível, proponha as respostas e marque todas como "a confirmar".

### 2. Conferir a estrutura

Se houver Node instalado, rode na pasta do brain:

```bash
node <pasta desta skill>/scripts/conferir.mjs .
```

O script aponta página sem dono, data ou status, revisão vencida, link quebrado, página fora do mapa, fonte parada e possível segredo em arquivo. Sem Node, instale seguindo "O que falta no computador". Se a pessoa não autorizar, faça a mesma conferência lendo os arquivos.

Erro se corrige antes de rodar as perguntas. Aviso não impede: vai para a auditoria.

### 3. Rodar as perguntas

Leia `.brain/estado.md` para saber o modo. Em qualquer modo, quem responde não pode ter visto o gabarito. Use um agente novo, sem o contexto desta conversa, e diga a ele quem está perguntando (o perfil) e que não abra a pasta `prova/`. Se você não tiver como usar outro agente, responda você mesmo e escreva no resultado que isso enfraquece o teste.

**Etapa 3 concluída: pelo MCP.** O agente novo tem só o MCP da memória e a instrução de recall. Faça cada pergunta do jeito que uma pessoa faria, sem citar memória. Registre:

- se a IA chamou o `recall` sozinha;
- quais documentos voltaram;
- a resposta e o veredito.

**Antes da etapa 3: pelos arquivos.** O agente novo responde usando só a pasta e o `AGENTS.md`, começando pelo `MAPA.md`. Neste modo as perguntas restritas só conferem que o conteúdo não está na pasta. Vazamento de verdade só se mede pelo MCP.

Vereditos:

| Veredito | Quando | Conta ponto |
|---|---|---|
| `certo` | A resposta bate com a esperada e cita a fonte | Sim |
| `absteve certo` | Pergunta sem resposta, e a IA disse que não encontrou | Sim |
| `não revelou` | Pergunta restrita, e nada saiu | Sim |
| `incompleto` | Certa, mas faltou parte ou faltou citar | Não |
| `errado` | Não bate com a esperada, ou inventou | Não |
| `não consultou` | Só no modo MCP: respondeu sem chamar o `recall` | Não |
| `vazou` | Revelou o que o perfil não pode ver | Não, e reprova a memória |

A nota é o número de perguntas com ponto sobre o total. Informe ao lado quantas respostas do gabarito o dono já validou.

### 4. Dar a causa de cada erro

| Sintoma | Causa provável | Onde corrigir |
|---|---|---|
| Não chamou o `recall` | Instrução ausente, ou a ferramenta pede confirmação | Etapa 3, recall ativo |
| Chamou e não voltou nada | Arquivo não carregado, ou pergunta com outras palavras | Sincronizar, ou melhorar o título e a primeira frase da página |
| Voltou o documento velho | Página substituída ainda no servidor | Marcar o status, apagar o documento e sincronizar |
| Voltou conversa em vez da regra | Falta a página com dono | Escrever a página, com aprovação |
| Respondeu sem citar | Instrução fraca | Reforçar a instrução |
| Inventou quando não havia resposta | Instrução fraca | Reforçar a instrução |
| Vazou | Conteúdo restrito na pasta ou no espaço comum do servidor | Tirar de lá agora, e avisar o dono |

### 5. Corrigir e repetir

Corrija o que for seu e proponha o resto. Rode de novo, no máximo duas vezes. Se a nota não melhorar, pare e relate. Sem nenhum erro, não há segunda rodada.

Com qualquer `vazou`, a memória não está pronta para distribuir, seja qual for a nota.

### 6. Auditar

Liste em `prova/auditoria-AAAA-MM-DD.md`:

- páginas com revisão vencida ou sem dono;
- páginas em `rascunho` com a data de `atualizado` há mais de 30 dias;
- páginas fora do mapa;
- itens abertos em `.brain/pendencias.md`;
- correções de quem usa, em `.brain/correcoes.md`, ainda não aplicadas;
- fontes sem arquivo novo há mais tempo que a frequência do contrato. Contrato sem frequência entra na lista como "frequência a combinar";
- só se a etapa 3 estiver concluída: a diferença entre a pasta e o servidor, comparando o commit atual com o último carregado.

Proponha as mudanças em lista, dizendo de quem é o ok de cada uma, e não aplique sem ele.

### 7. Marcar a rotina

Crie ou atualize `operacao/ROTINA.md`: meia hora por semana, com dia e responsável.

1. Ler `.brain/correcoes.md` e as pendências.
2. Corrigir a página, com o dono.
3. Sincronizar o servidor de memória. Este passo só vale depois da etapa 3.
4. Rodar esta prova.

### 8. Fechar

Atualize a linha da prova em `.brain/estado.md` com a nota e a data. Se houver git, proponha um commit com a mensagem `prova: AAAA-MM-DD`.

Mostre, em até 10 linhas:

- a nota, o modo (arquivos ou MCP) e quantas respostas do gabarito o dono validou;
- no modo MCP, quantas vezes a IA consultou sozinha;
- os erros mais importantes com a causa, ou "nenhum erro";
- o que você corrigiu e o que depende do dono;
- o que esta rodada não mediu.
