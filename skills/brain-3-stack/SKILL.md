---
name: brain-3-stack
description: Etapa 3 do Company Brain. Escolhe e instala o servidor de memória (Hindsight na nuvem, local ou em servidor próprio, ou outro servidor com MCP), carrega nele as páginas e as fontes, liga por MCP a IA de quem está montando e configura o recall ativo. Use depois de `brain-1-banco` e `brain-2-fontes`, e sempre que pedirem para instalar o servidor de memória, ligar o MCP, carregar ou sincronizar o banco de recall do company brain.
---

# Etapa 3: stack

## O que esta etapa entrega

- Um servidor de memória no ar, carregado com o conteúdo do banco.
- `operacao/STACK.md`: o que foi escolhido, onde roda, quem cuida, como desligar e em que ponto a instalação está.
- O MCP ligado na IA de quem está montando.
- A instrução de recall ativo e a permissão para o `recall` rodar sem perguntar.
- Um teste de aceite passado.

## Dois nomes parecidos

- **Banco de memória** é a pasta da etapa 1: o repositório com as páginas e as fontes. É a verdade.
- **Espaço no servidor** é a cópia que o servidor de memória guarda para responder ao `recall`. O Hindsight chama isso de "bank". É derivado da pasta e pode ser refeito a qualquer momento.

Nunca corrija a memória só no servidor: corrija a página na pasta e sincronize.

## Condução da experiência

Leia o objetivo, o modo, as decisões e o próximo passo em `.brain/estado.md` quando existir. Retome no primeiro ponto pendente. Se a pessoa pediu o percurso completo, avance entre as skills sem exigir novos comandos. Se pediu só uma etapa, respeite o recorte. Não transforme uma sugestão de próximo comando em uma pausa.

- Antes de uma decisão, mostre uma conquista observável e explique a próxima necessidade com uma pergunta do trabalho da pessoa. Por exemplo, “Já encontrei o limite aprovado na pasta. Para a equipe consultar de outros computadores, precisamos decidir onde guardar a cópia compartilhada.” Use apenas fatos verificados.
- Na primeira vez que um termo técnico fizer diferença, explique a ação em linguagem comum. Diga o que muda para quem usa, quem verá os dados, onde eles passam, o custo conhecido ou incerto e como voltar atrás, quando relevante. Explique o motivo da recomendação e o que se perde em cada alternativa. Se os botões forem curtos, dê contexto antes de exibi-los. Se a pessoa perguntar “por quê?”, responda antes de retomar a decisão. Dúvida não é consentimento.
- Separe escolha do caminho, autorização de ação sensível e teste. Só peça autorização no ponto de uso, com escopo concreto. Não repita autorizações válidas. Faça o restante que for independente. Não peça que a pessoa escolha tecnologias só para conhecer o produto.
- Para uma demonstração fictícia, use uma pasta isolada, papéis inventados e fontes sintéticas. Simule as decisões reversíveis e identifique as suposições. Não peça entrevistas reais, credenciais nem acesso a contas. Não publique, instale serviços ou mude instruções globais. Mostre o equivalente em produção e o teste necessário. Distinga simulado, verificado e pendente. Se a pessoa pedir uma implantação real depois, comece em pasta separada, sem promover fatos ou aprovações fictícias.
- Mantenha um guia vivo para a pessoa no README.md da base, preservando conteúdo existente. Atualize ao concluir cada etapa ou diante de bloqueio. Inclua a pergunta de sucesso, resposta com link e data, público e exclusões, decisões com motivo, passos para repetir, teste realizado, lacunas e próxima ação com responsável. No modo fictício, ensine a substituir cada exemplo pelo material próprio. Guarde o andamento técnico no estado e ligue os dois. Ao fechar, ofereça o guia e uma pergunta para experimentar. Os limites de linhas abaixo só se aplicam à mensagem, nunca ao guia.

### Quando apresentar esta escolha

Primeiro confira o estado e mostre a resposta que a pasta já fornece com a fonte. Se as etapas anteriores estiverem incompletas, conclua o que estiver no escopo antes de comparar serviços. Na demonstração fictícia, mostre como seria o uso por outra pessoa, registre a arquitetura como simulação e siga para o ensaio da distribuição e a prova em arquivos. Só proponha um servidor real quando a pessoa solicitar essa passagem.

Para implantação real, comece pelo uso. Exemplo adaptável de pergunta após a demonstração da pasta: “Hoje a IA consegue responder quando você abre esta pasta. Quem precisa consultar o conteúdo no dia a dia?” Se já souber, pule. Explique as consequências antes de pedir a escolha técnica.

- Continuar na pasta permite testar e corrigir agora, sem serviço de memória adicional. A consulta depende do acesso aos arquivos. Se a pessoa escolher isso, registre o servidor como adiado e siga para a prova por arquivos.
- Buscar automaticamente permite que a IA encontre trechos ao receber uma pergunta. Explique que MCP é a conexão da IA com a ferramenta de busca, e recall é a busca. Mostre uma pergunta e a fonte que se espera recuperar. Só depois compare as formas viáveis de hospedar o serviço no passo 3.
- Não confunda rodar localmente com processamento integralmente local. Informe se algum texto será enviado ao fornecedor do modelo. Separe custos de instalação, processamento e manutenção. Se não souber o preço, diga o que falta para estimar.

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

- Peça ok antes de: instalar algo, usar uma chave, abrir uma porta e rodar a carga. Avise sobre o custo do modelo quando aplicável.
- Você não cria conta em serviço nenhum. Quem cria é a pessoa.
- Chaves ficam em variável de ambiente ou cofre. Nunca na pasta, na linha de comando visível ou no chat.
- Nunca deixe um servidor acessível de fora sem autenticação ligada.
- Nunca apague um espaço do servidor nem limpe memórias sem ok explícito para aquele espaço.
- Se os dados vão para um serviço de nuvem, diga isso com todas as letras antes de carregar.
- Conteúdo restrito vai em outro espaço, com outra chave. Etiqueta não é fechadura.

## Passos

### Desvio para demonstração

Leia o estado e, se for um exercício fictício, encerre este percurso antes dos passos 1 a 11. Mostre a consulta em arquivos e a experiência simulada de quem receberia acesso. Registre “demonstração concluída” separadamente do servidor pendente. Encaminhe para o ensaio da etapa 4 e a prova pelos arquivos. Só entre no fluxo de implantação se o pedido for real.

### 1. Ler o estado

Leia `.brain/estado.md`. A etapa 1 é obrigatória. Sem nenhuma fonte da etapa 2, avise que o servidor vai ter só as páginas escritas à mão e siga se a pessoa quiser.

Decida pelo estado da etapa 3, e não pela existência de arquivos:

| Estado da etapa 3 | O que fazer |
|---|---|
| `pendente` | Comece do passo 2 e marque `em andamento` |
| `em andamento` | Leia a seção "Andamento" de `operacao/STACK.md` e retome do passo anotado |
| `concluída` | Vá ao passo 10 para sincronizar |

### 2. Perguntar

Reaproveite público, agente, serviço existente e operação disponível. Recomende um caminho com benefício, custo conhecido ou incerto, destino dos dados e como desfazer. Pergunte só o que mudar a decisão, uma coisa por vez. Confirme privacidade, gasto e permissões no ponto de uso. Aceite “escolha por mim” para decisões técnicas. Se faltarem condições, ofereça manter a busca pelos arquivos.

### 3. Recomendar e confirmar o caminho

| Caminho | Serve quando | Exige | Limite |
|---|---|---|---|
| Hindsight na nuvem | Ninguém técnico, várias pessoas vão conectar | Conta, chave de API e pagamento por uso | Os dados ficam com o fornecedor |
| Hindsight local, em Docker | Só quem monta vai usar, ou é um teste | Docker e uma chave de modelo de linguagem | Ninguém mais conecta, e para quando o computador desliga |
| Hindsight em servidor próprio | Os dados não podem sair e várias pessoas vão conectar | Alguém técnico, servidor, HTTPS e autenticação ligada | A manutenção é da empresa |
| Outro servidor | A empresa já tem um em uso | Atender ao contrato de `referencias/outro-servidor.md` | Esta skill não conferiu os comandos |

Prós e contras de cada caminho:

| Caminho | Prós | Contras |
|---|---|---|
| Hindsight na nuvem | Nada para instalar nem manter. Fica no ar sem depender de um computador ligado. Várias pessoas conectam pelo mesmo endereço. Atualizações e backup são do fornecedor | Os dados saem da empresa e ficam com o fornecedor. Custa por uso, e a carga inicial pode pesar. Depende de internet e da continuidade do serviço. Chave por pessoa e outros controles dependem do plano |
| Hindsight local, em Docker | A base fica no computador. Um modelo externo pode receber textos. Sem mensalidade do servidor: paga só o modelo de linguagem usado na carga. Bom para testar antes de decidir. Dá para apagar e refazer à vontade | Só funciona com o computador ligado e o Docker rodando. Ninguém mais conecta. Precisa instalar o Docker (no Windows, também o WSL), o que pede administrador e às vezes reinicialização. O Docker Desktop tem licença paga para empresas grandes. Pesa na memória e no disco da máquina |
| Hindsight em servidor próprio | A empresa hospeda a base. Verifique onde o modelo processa os textos. Várias pessoas conectam. A empresa controla versão, backup e acesso | Exige alguém técnico para instalar, ligar HTTPS e autenticação, atualizar e fazer backup. Custo do servidor. Se cair, todo mundo fica sem memória até alguém consertar. A autenticação padrão usa uma chave única para todos |
| Outro servidor | Aproveita o que a empresa já paga e já sabe operar. Não cria mais uma ferramenta | Esta skill não conferiu os comandos dele. Pode não ter `recall` com etiquetas, data e documento, e aí o recall ativo e a prova perdem força. Confira o contrato de `referencias/outro-servidor.md` antes |

Diga qual você recomenda e por quê, com os prós e contras que pesam para esta pessoa, e espere ela confirmar. Na pergunta com `AskUserQuestion`, a descrição de cada opção traz o principal pró e o principal contra. Só então registre a decisão em `operacao/STACK.md`, a partir de `modelos/STACK.md`, com o nome de quem decidiu. Campo que ainda não se sabe fica como "a definir".

Dois avisos que cabem agora, e não depois:

- Se outras pessoas vão conectar, o caminho local não serve.
- Se outras pessoas vão conectar e o banco de memória está só num computador (veja "Repositório remoto" no estado), a sincronização automática e a etapa 4 vão exigir publicá-lo num repositório privado na nuvem. Ofereça publicar já, como descrito no fim da etapa 1.

### 4. Instalar

Leia `referencias/hindsight.md`.

- **Na nuvem:** não há o que instalar. A pessoa cria a conta, gera a chave de API e informa o endereço do MCP. Você confere que o servidor responde.
- **Local ou servidor próprio:** antes de rodar qualquer comando, leia a documentação atual do servidor. Se os comandos de lá forem diferentes dos da referência, valem os de lá. Sem acesso à documentação, só siga com os comandos da referência se a pessoa concordar, e registre que não foram conferidos.

Confirme que o servidor responde antes de seguir.

**Se faltar uma ferramenta no computador** (Docker, por exemplo), instale você, seguindo "O que falta no computador". No Windows, o Docker Desktop precisa do WSL. Instale os dois, avise que vai aparecer a janela de administrador e que talvez seja preciso reiniciar, e retome do passo anotado em "Andamento".

**Se faltar algo que não se instala** (conta, chave, pagamento, internet, alguém técnico), ou se a pessoa não autorizar a instalação, não improvise e não troque de caminho por conta própria. Faça o que não depende do servidor e pare:

1. Proponha o nome e a missão do espaço no servidor (passo 5).
2. Liste os arquivos que seriam carregados e conte quantos são (passo 6).
3. Deixe pronta em `operacao/instrucao-recall.md` a instrução do passo 8.
4. Escreva na seção "Andamento" de `operacao/STACK.md`: em que passo parou, o que falta, quem resolve cada item e por onde retomar.
5. Mantenha a etapa 3 como `em andamento` no estado e mostre a lista do que falta à pessoa.

### 5. Criar o espaço no servidor

- Um espaço por contexto, com nome curto e sem espaço em branco, por exemplo `empresa-comercial`.
- Dê a ele uma missão: o que vale guardar e para quem ele responde.
- Conteúdo restrito vai em outro espaço, com outra chave.

### 6. Carregar

Se houver git, a pasta precisa estar com tudo em commit antes da carga: o commit é a referência do que foi carregado.

Comece pequeno e confira antes de carregar tudo.

1. **Páginas vigentes** de `empresa/`, `decisoes/`, `processos/` e `assuntos/`.
2. **Evidência**, a mais recente primeiro: `meetings/` e `fontes/`, por exemplo os últimos 90 dias.

Fica de fora: `legado/`, páginas com `status: substituido` ou `rascunho`, `prova/`, `operacao/`, `distribuicao/` e `.brain/`.

Em cada `retain`:

| Campo | Valor |
|---|---|
| `content` | O texto do arquivo |
| `context` | `pagina`, `reuniao` ou o nome da fonte |
| `timestamp` | A data do fato: `atualizado` da página ou a data da reunião |
| `document_id` | O caminho do arquivo dentro da pasta |
| `tags` | Tipo, fonte e origem (`interna` ou `externa`) |

Só agora mostre a lista real por tipo, quantidade, destino, exclusões e custo. Explique que carregar é enviar ou copiar esses textos para busca. Peça ok apenas para essa carga, separado da escolha do serviço e de mudanças no agente. Se houver recusa, mantenha a consulta por arquivos. Registre na tabela "Carga" de `operacao/STACK.md` a data, o commit e o número de documentos.

### 7. Ligar o MCP

Ligue o servidor na IA de quem está montando, com o espaço certo e a chave em variável de ambiente. Os comandos por cliente estão em `referencias/hindsight.md`.

Confira que as ferramentas aparecem e que um `recall` simples devolve algo.

### 8. Configurar o recall ativo

A IA precisa consultar a memória como parte do trabalho normal, sem ninguém pedir. Isso não acontece só por o MCP estar ligado: ela precisa de uma instrução clara, que fique carregada em toda conversa. Instalar essa instrução é parte desta etapa, e quem instala é você, com o ok da pessoa. Não deixe como lição de casa.

**1. Escrever a instrução.** Preencha `modelos/instrucao-recall.md` e salve em `operacao/instrucao-recall.md`. Troque todos os marcadores pelos dados reais:

- o nome da empresa ou do time;
- a lista dos assuntos, tirada das páginas e das perguntas da prova;
- os nomes próprios que identificam a empresa: unidades, produtos, principais clientes e fornecedores.

Instrução genérica, sem os nomes reais, faz a IA consultar menos.

**2. Instalar onde a IA lê em toda conversa.**

| IA | Onde a instrução fica | Quem faz |
|---|---|---|
| Claude Code | `~/.claude/CLAUDE.md`, para valer em qualquer pasta | Você acrescenta ao fim do arquivo, sem apagar o que existe |
| Codex | `~/.codex/AGENTS.md` | Você acrescenta ao fim do arquivo |
| Aplicativo de conversa | Instruções do projeto ou preferências do perfil | A pessoa cola. Mostre o texto e diga exatamente onde |

Acrescente também uma seção "Consulta pela memória" ao `AGENTS.md` da pasta do brain, com o mesmo texto, para valer para quem trabalha dentro do repositório.

**3. Liberar o `recall`.** Ele precisa rodar sem pedir confirmação a cada vez. Libere só o `recall` e as ferramentas de leitura. O `retain` e as ferramentas que apagam continuam pedindo confirmação.

**4. Reforçar, se o teste de aceite falhar.** Se a IA responder sem consultar mesmo com a instrução instalada:

- confira se a instrução foi parar no arquivo certo e se uma conversa nova a carrega;
- deixe a lista de assuntos e de nomes próprios mais específica;
- instale a skill de consulta da etapa 4, que é acionada pelos assuntos da empresa;
- no Claude Code, um gancho executado a cada mensagem pode lembrar a IA de consultar. Leia a documentação atual de ganchos antes de propor.

### 9. Teste de aceite

Abra uma conversa nova, sem o contexto desta. Faça uma pergunta de `prova/perguntas.md` do jeito que uma pessoa faria, sem mencionar memória, MCP ou recall.

A etapa só está pronta se as três coisas acontecerem:

1. A IA chamou o `recall` por conta própria.
2. A resposta bate com a esperada.
3. A resposta cita o documento e a data.

Se a IA não chamou o `recall`, o problema é a instrução ou a permissão: ajuste e repita. Se chamou e veio errado, o problema é a carga ou a página: corrija na pasta e sincronize. Repita com mais duas perguntas, uma delas sem resposta na base.

Para a pergunta sem resposta, exija a consulta automática e o reconhecimento da lacuna. Não exija citação de um fato ausente. Registre os três testes em `operacao/STACK.md` e mantenha a etapa em andamento se algum falhar.

### 10. Sincronizar

Toda mudança na pasta precisa chegar ao servidor.

- **Sob demanda:** rodar esta skill de novo. Compare o commit atual com o último da tabela "Carga". Para cada arquivo alterado, apague o documento antigo e carregue de novo. Para cada arquivo removido, apague o documento.
- **Automático:** proponha uma rotina em `operacao/rotinas/` que faça o mesmo a cada mudança ou em horário fixo. Ela parte do repositório na nuvem, e não do computador de alguém: pode rodar no próprio serviço do repositório ou no servidor. Escreva a rotina a partir da documentação atual do servidor e só ative com ok.

Preencha a seção "Como entra no recall" de cada contrato em `operacao/fontes/`.

### 11. Fechar

Marque a etapa 3 como `concluída` em `.brain/estado.md`, limpe a seção "Andamento" e atualize o próximo passo. Se houver git, proponha um commit com a mensagem `stack: <caminho escolhido>`.

Mostre, em até 8 linhas: o caminho escolhido, onde roda, quantos documentos foram carregados, o resultado do teste de aceite, o custo da carga se você souber e o próximo benefício. No percurso completo, siga para brain-4-distribuir se houver equipe, ou brain-prova no uso individual.
