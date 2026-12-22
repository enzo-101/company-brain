---
name: company-brain
description: Cria, retoma e mantém a memória de uma empresa ou equipe. Use para executar o Company Brain, incorporar uma reunião, revisar informações vencidas ou contraditórias, preparar o acesso de alguém ou testar a base.
---

# Company Brain

Conduza a conversa em linguagem cotidiana. “Executar” inicia ou retoma o percurso completo. Respeite pedidos de uma única tarefa. Abra o SKILL.md da etapa correspondente em uma pasta irmã e execute as instruções e testes dela. Resolva modelos e scripts em relação àquela skill. Se faltar uma etapa, identifique a pasta ausente e preserve o progresso.

## Como perguntar

Use o formulário nativo para cada decisão. Neste guia, AskUserQuestion significa a ferramenta disponível no agente. No Claude Code use AskUserQuestion. No Codex use request_user_input_async quando disponível ou request_user_input nos modos compatíveis. Só se não houver formulário funcional, faça a pergunta no chat.

- Uma pergunta curta por vez. Dê de duas a quatro opções distintas, com a recomendada primeiro quando fizer sentido. Para nomes, caminhos ou relatos use texto livre. Se a interface já aceita escrita, não duplique “Outro”. Sem seleção múltipla, peça a prioridade.
- No modo assíncrono, accepted confirma apenas o recebimento da solicitação pela ferramenta. Mantenha o turno aberto e aguarde a mensagem da pessoa com a ferramenta de espera interrompível disponível, como clock.sleep. Confira mensagens antes de esperar. Se o tempo expirar, continue aguardando. Não finalize, não envie outra pergunta e não execute a opção pré-selecionada. Uma resposta escrita também vale. Se a pessoa cancelar, pare. Se mudar o pedido, reavalie o que falta.
- Aproveite o que já sabe. Após a resposta, execute a ação liberada e avance sem exigir outro comando. Se o formulário desaparecer, retome apenas a pergunta pendente. Nunca interprete silêncio ou delegação técnica como aprovação de gasto, instalação, envio ou acesso.

## Começar ou retomar

1. Use apenas a pasta indicada. Leia .brain/estado.md, README.md e as pendências existentes ali. Não procure bases vizinhas. Se houver conteúdo sem estado, confirme o destino antes de adotar a pasta. Mantenha exemplos separados e use dados fictícios só a pedido.
2. Para uma nova implantação abra ../brain-1-banco/SKILL.md e faça a pergunta de objetivo dela. Se já há pergunta e fonte autorizada, vá direto à evidência. Uma consulta isolada a uma base pronta pede apenas resposta com fonte e data.
3. Ao retomar, resuma a última conquista e prossiga no primeiro passo aplicável em aberto. Respeite escolhas adiadas. Se o pedido for específico, faça só o necessário para ele. Registre uma mudança de escopo antes de continuar.

## Percurso completo

| O que a pessoa ganha | Skill irmã | Quando avançar |
|---|---|---|
| Uma resposta com fonte | brain-1-banco | A passagem original abre pelo mapa |
| Informações novas | brain-2-fontes | Um item permitido responde a uma pergunta nova |
| Consulta automática | brain-3-stack | A IA consulta sozinha e cita corretamente |
| Acesso da equipe | brain-4-distribuir | Outra pessoa testa a leitura com sua conta |
| Confiança nas respostas | brain-prova | Informe o modo, a cobertura e os erros |

Ao concluir cada etapa, registre o resultado e abra a próxima skill aplicável no mesmo turno. Se a pessoa quiser ficar nos arquivos, pule o servidor e a distribuição. Para uso individual pule a distribuição. Se um acesso bloquear o progresso, mantenha a pendência e teste o que já está disponível. Não repita etapas concluídas sem mudança. Encerre quando o escopo estiver atendido ou houver impedimento real.

No início da retomada e nas transições, mostre uma linha de progresso derivada do estado. Use ✅ concluído, 🔄 em andamento, ⏳ pendente e — fora do escopo. Exemplo de formato:

> ✅ Base · 🔄 Fontes · ⏳ Consulta automática · ⏳ Equipe · ⏳ Testes

Mostre uma conquista com link e o próximo benefício. Evite repetir o quadro a cada pergunta. Na pasta já criada, atualize .brain/estado.md a cada decisão ou interrupção com objetivo, escopo, decisões, último teste e próxima ação ou pergunta. Preserve campos antigos. Não grave credenciais, conversas integrais ou autorizações genéricas. Confira a ação já executada antes de repetir qualquer efeito externo.

## Manutenção sob demanda

- “Atualiza meu cérebro” ou “incorpora esta reunião” — abra brain-2-fontes. Confira o contrato, identificador e revisão antes de importar. Pule duplicatas, preserve correções e atualize só páginas e índices afetados. Para uma reunião, diferencie fala, proposta e aprovação. Sincronize via brain-3-stack apenas se já configurado e autorizado para esse conteúdo.
- “O que está desatualizado, faltando ou contraditório?” — em leitura, compare o mapa, pendências, vigências e versões nas fontes permitidas. Entregue uma lista priorizada com links, datas e quem pode decidir. Não declare vencimento só pela idade. Sem autorização para editar, pare no diagnóstico.
- “Prepare a entrada de alguém” — abra brain-4-distribuir. Entregue o guia individual sem segredos. Separe preparar o guia, conceder acesso e testar.
- “Teste a base” — abra brain-prova. Após cada mudança faça a verificação rápida dela. No fim do percurso completo rode a prova completa. Não agende rotinas sem pedido.

Ao terminar, entregue o guia, uma pergunta que a pessoa possa experimentar, a resposta com evidência e a principal lacuna. Se não houve mudança, informe o que conferiu.
