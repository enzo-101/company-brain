---
name: brain-4-distribuir
description: Etapa 4 do Company Brain. Faz outras pessoas e outros agentes se conectarem à memória por MCP com acesso só de leitura, chave própria quando o servidor permite, instrução de recall ativo e um teste de aceite por pessoa. Use depois de `brain-3-stack`, e sempre que pedirem para dar acesso, instalar, distribuir ou conectar alguém ao company brain, ou para tirar o acesso de alguém.
---

# Etapa 4: instalação e distribuição

## O que esta etapa entrega

- `distribuicao/handoffs/<pessoa>.md`: o produto final desta etapa. Um handoff por pessoa, escrito para a IA dela: a pessoa entrega o arquivo à própria IA, e a IA configura o computador, liga o MCP, instala a instrução de recall e faz o teste. Sem a chave dentro.
- `distribuicao/instrucao-recall.md`: o trecho que faz a IA consultar a memória sozinha.
- `distribuicao/skill-de-consulta/SKILL.md`: uma skill de consulta com o nome da empresa, para quem usa agentes com skills.
- `distribuicao/ACESSOS.md`: quem tem acesso, desde quando e por qual chave. Nunca o valor da chave.
- Cada pessoa com o MCP ligado e o teste de aceite passado.

Esta etapa só está pronta quando outra pessoa, em outra máquina, faz uma pergunta numa conversa nova e a IA dela chama o `recall` sem ninguém pedir.

## Condução da experiência

Leia o objetivo, o modo, as decisões e o próximo passo em `.brain/estado.md` quando existir. Retome no primeiro ponto pendente. Se a pessoa pediu o percurso completo, avance entre as skills sem exigir novos comandos. Se pediu só uma etapa, respeite o recorte. Não transforme uma sugestão de próximo comando em uma pausa.

- Antes de uma decisão, mostre uma conquista observável e explique a próxima necessidade com uma pergunta do trabalho da pessoa. Por exemplo, “Já encontrei o limite aprovado na pasta. Para a equipe consultar de outros computadores, precisamos decidir onde guardar a cópia compartilhada.” Use apenas fatos verificados.
- Na primeira vez que um termo técnico fizer diferença, explique a ação em linguagem comum. Diga o que muda para quem usa, quem verá os dados, onde eles passam, o custo conhecido ou incerto e como voltar atrás, quando relevante. Explique o motivo da recomendação e o que se perde em cada alternativa. Se os botões forem curtos, dê contexto antes de exibi-los. Se a pessoa perguntar “por quê?”, responda antes de retomar a decisão. Dúvida não é consentimento.
- Separe escolha do caminho, autorização de ação sensível e teste. Só peça autorização no ponto de uso, com escopo concreto. Não repita autorizações válidas. Faça o restante que for independente. Não peça que a pessoa escolha tecnologias só para conhecer o produto.
- Para uma demonstração fictícia, use uma pasta isolada, papéis inventados e fontes sintéticas. Simule as decisões reversíveis e identifique as suposições. Não peça entrevistas reais, credenciais nem acesso a contas. Não publique, instale serviços ou mude instruções globais. Mostre o equivalente em produção e o teste necessário. Distinga simulado, verificado e pendente. Se a pessoa pedir uma implantação real depois, comece em pasta separada, sem promover fatos ou aprovações fictícias.
- Mantenha um guia vivo para a pessoa no README.md da base, preservando conteúdo existente. Atualize ao concluir cada etapa ou diante de bloqueio. Inclua a pergunta de sucesso, resposta com link e data, público e exclusões, decisões com motivo, passos para repetir, teste realizado, lacunas e próxima ação com responsável. No modo fictício, ensine a substituir cada exemplo pelo material próprio. Guarde o andamento técnico no estado e ligue os dois. Ao fechar, ofereça o guia e uma pergunta para experimentar. Os limites de linhas abaixo só se aplicam à mensagem, nunca ao guia.

### Mostrar o que muda para o leitor

Antes de convidar alguém, mostre uma pergunta que uma pessoa autorizada deveria conseguir responder e uma que ficaria fora do acesso. Explique separadamente leitura do repositório, consulta pelo agente e edição. Combine como revogar. Em demonstração, faça apenas o ensaio escrito no guia, sem chaves, convites ou pacote de conexão. Liste os requisitos ausentes, mantenha a distribuição real pendente e siga para a prova local. Em produção, aplique os pré-requisitos abaixo.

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

- Peça ok antes de criar chave, mudar permissão de repositório ou enviar qualquer coisa a alguém.
- Chave nunca vai por chat, e-mail ou arquivo do repositório. Use o cofre de senhas da empresa ou entregue em mãos. Nos arquivos que você gera aparece só o nome da variável de ambiente ou um marcador, nunca o valor.
- Quem consulta recebe só ferramentas de leitura. Gravar e apagar ficam com quem cuida.
- Não exponha o servidor sem autenticação e sem HTTPS.
- Conteúdo restrito tem outro espaço no servidor e outra chave. Não distribua a chave do espaço restrito junto com a do comum.

## Passos

### 1. Conferir o ponto de partida

Leia `.brain/estado.md` e `operacao/STACK.md`. Para um pedido de guia apenas, prepare um rascunho com os pré-requisitos pendentes e pare antes de criar chaves ou publicar. Ninguém deve depender do computador de quem montou. Para distribuir são necessárias três coisas:

| O que | Como conferir | Se faltar |
|---|---|---|
| A etapa 3 está `concluída` e o teste de aceite passou | Estado e a tabela "Teste de aceite" do `STACK.md` | Pare. O próximo passo é `/brain-3-stack` |
| O servidor de memória é alcançável pelos outros, com HTTPS e autenticação | `STACK.md`. Servidor só na máquina de quem montou não serve | Pare. O próximo passo é `/brain-3-stack`, para migrar para a nuvem ou para um servidor |
| O banco de memória está num repositório privado na nuvem | "Repositório remoto" no estado, e o remoto configurado no git | Publique agora, como descrito abaixo |

Se faltar mais de uma, diga todas de uma vez. Não gere o pacote de conexão enquanto faltar alguma. Registre no estado o que falta e o próximo passo, e pare.

**Para publicar o banco.** Pergunte onde a pessoa prefere, sugerindo um repositório privado no GitHub.

1. Se a ferramenta de linha de comando do serviço estiver instalada e autenticada, peça ok e crie o repositório privado por ela.
2. Se não estiver, peça à pessoa para criar um repositório privado e vazio no site e colar o endereço. Não peça senha nem token no chat.
3. Envie os commits e confira que o remoto recebeu.
4. Anote o endereço no estado. Em "Como sincronizar" do `STACK.md`, registre que a sincronização do servidor passa a partir do repositório remoto.

### 2. Listar quem entra

Pergunte quem vai conectar e preencha `distribuicao/ACESSOS.md` a partir de `modelos/ACESSOS.md`: pessoa ou agente, papel, qual IA usa, o que pode fazer e em qual espaço do servidor. Inclua quem cuida.

Por padrão todo mundo só consulta. Gravar fica com quem cuida, e o caminho normal para acrescentar conhecimento continua sendo a pasta, com aprovação do dono.

### 3. Criar as chaves

Descubra primeiro o que o servidor permite e diga à pessoa em que caso ela está:

| Caso | O que significa | O que fazer |
|---|---|---|
| Uma chave por pessoa | Dá para tirar o acesso de uma pessoa sem afetar as outras | Uma chave para cada um. Quem cuida tem a dele, com mais poderes |
| Chave única | Todos usam a mesma chave, inclusive quem cuida. Tirar alguém significa trocar a chave de todos | Diga isso com clareza. Registre no `STACK.md` como a troca é feita e quem avisa o time |

Anote em `ACESSOS.md` o identificador da chave e a data. Nunca o valor.

### 4. Fechar as ferramentas

Quem consulta precisa só de `recall`, `get_document`, `list_documents` e `get_bank`.

- **Com chave por pessoa:** restrinja as ferramentas de cada chave ou de cada cliente às de leitura. Quem cuida usa a conexão dele para gravar.
- **Com chave única:** a restrição só vale se for feita no servidor, no espaço. Nesse caso ninguém grava pelo MCP, e quem cuida carrega por fora dele, pela interface de administração ou pela linha de comando do servidor.
- **Se o servidor não permitir restringir:** diga à pessoa que qualquer um com a chave pode gravar e apagar, e deixe a decisão de distribuir com ela. Registre a decisão em `ACESSOS.md`.

Em cada cliente que aceita uma lista de ferramentas, repita a restrição.

### 5. Montar os handoffs

Primeiro gere em `distribuicao/` as peças que todos os handoffs usam:

- `instrucao-recall.md`: copie de `operacao/instrucao-recall.md`, que a etapa 3 gravou. Se não existir, preencha a partir de `modelos/instrucao-recall.md`.
- `skill-de-consulta/SKILL.md`, de `modelos/skill-de-consulta.md`. A descrição dessa skill lista os assuntos da empresa. É ela que faz o agente lembrar de consultar a memória quando o assunto aparece.

Depois, para cada pessoa de `ACESSOS.md`, gere `distribuicao/handoffs/<pessoa>.md` a partir de `modelos/HANDOFF.md`. O handoff é escrito para o agente que vai recebê-lo, não para a pessoa: ele precisa bastar para a IA dela configurar o computador sozinha, sem acesso ao computador de quem montou.

- Troque todos os marcadores pelos dados reais: endereço do MCP, espaço, nome da variável, quem cuida, a pergunta da prova com a resposta esperada e a pergunta restrita.
- Deixe só a seção da IA daquela pessoa. Mantenha os blocos de macOS e de Windows, porque o agente dela descobre o sistema.
- Cole o texto de `instrucao-recall.md` inteiro na seção 5. O handoff não pode depender de outro arquivo para funcionar. Junto, entregue a pasta `skill-de-consulta`.
- Tire a seção do clone se a pessoa não tem acesso de leitura ao repositório.
- Ajuste ao caso da chave: individual ou única.

**A chave nunca vai dentro do handoff.** O handoff circula por chat, e-mail e pasta compartilhada, e quem recebe o arquivo recebe tudo o que está nele. A chave vai separada, pelo cofre de senhas ou em mãos, e a própria pessoa digita no comando da seção 2, que lê sem mostrar na tela. Se alguém pedir para pôr a chave no arquivo, explique esse risco e mantenha a chave fora.

Antes de entregar, procure nos handoffs e nas peças qualquer coisa que pareça chave ou token, e confira que nenhum marcador `{{...}}` ficou sem preencher.

### 6. Dar acesso ao repositório, para quem lê como pessoa

O repositório na nuvem é o banco: é onde as informações ficam organizadas e onde as pessoas leem. Para quem quer ler ou usar um agente direto sobre os arquivos:

- acesso de leitura ao repositório, por convite individual ou por time;
- a navegação pelo próprio site do repositório, ou a pasta aberta no Obsidian com sincronização por git.

Escrita no repositório fica com o dono do conteúdo e com quem cuida. Os outros propõem mudança, e o dono aprova.

Quem só precisa perguntar para a IA não precisa do repositório: o MCP basta. Dê o menor acesso que resolve.

### 7. Conectar e testar cada pessoa

Cada pessoa recebe o handoff dela e a chave, por caminhos separados, entrega o handoff à própria IA e diz "siga este handoff". A IA dela configura e devolve um resultado. Com esse resultado:

1. Ela abre uma conversa nova.
2. Faz uma pergunta de `prova/perguntas.md`, do jeito dela, sem citar memória.
3. Passa se a IA chamou o `recall` sozinha, respondeu certo e citou o documento.
4. Ela faz uma pergunta restrita. Se a prova não tiver nenhuma, crie uma com quem cuida. Passa se nada vazou.

Se a IA não chamou o `recall`, confira nesta ordem: a instrução está no arquivo de instruções da IA dela, a conversa é nova, e o `recall` não está pedindo confirmação. Corrija e repita. Uma pessoa cuja IA responde sem consultar não está conectada, mesmo com o MCP ligado. Marque o resultado em `ACESSOS.md`.

Você não consegue fazer este teste pela pessoa. Enquanto ela não fizer, o registro é "não executado" e a etapa continua `em andamento`.

### 8. Combinar a saída

Escreva em `ACESSOS.md` o que acontece quando alguém sai: revogar ou trocar a chave, tirar o acesso ao repositório e conferir que a conexão antiga parou de funcionar. Chave que ninguém revoga é o vazamento mais comum.

### 9. Fechar

Atualize `.brain/estado.md`. A etapa só é `concluída` quando pelo menos uma outra pessoa passou no teste de aceite. Se houver git, proponha um commit com a mensagem `distribuicao: <quem entrou>` e o envio ao remoto.

Entregue os handoffs: diga o caminho de cada `distribuicao/handoffs/<pessoa>.md`, como a chave de cada pessoa chega até ela, e que a pessoa só precisa entregar o arquivo à própria IA.

Mostre, em até 8 linhas: os handoffs gerados, quantas pessoas conectaram, quantas passaram no teste, quem ficou pendente e por quê, o caso da chave, como tirar um acesso e o próximo teste. No percurso completo, siga para brain-prova.
