# Fonte: reuniões

Costuma ser a melhor primeira fonte: tem data, contexto e o motivo das decisões.

O objetivo aqui é as transcrições chegarem sozinhas ao repositório. Baixar arquivo à mão toda semana é um caminho que as pessoas abandonam: use só para o primeiro lote ou quando a ferramenta não oferece outro jeito.

## 1. Mapear as ferramentas

Não presuma qual ferramenta a pessoa usa. Pergunte uma por vez, com `AskUserQuestion`:

1. Que ferramenta grava ou transcreve as reuniões? Pode ser mais de uma: Wispr Flow, Google Meet, Zoom, Teams, tl;dv, Fireflies, Otter, Granola, Fathom, Monologue ou outra.
2. De quais pessoas as reuniões entram, e em que conta de cada uma?
3. Qual é o plano de cada conta? Em muitas ferramentas a API só existe no plano pago.
4. Onde as transcrições ficam hoje: só dentro da ferramenta, ou já vão para alguma pasta?

Registre uma linha por ferramenta e por conta em `operacao/FONTES.md`.

Se o repositório já tem `meetings/` alimentada por uma sincronização que funciona, ela é a fonte. Não crie outra rotina nem outra pasta para as mesmas reuniões: registre a que existe no contrato (ferramenta, como roda, mensagem de commit que ela usa) e siga para a exclusão e o teste de chegada.

## 2. Descobrir como cada ferramenta se conecta

Para cada ferramenta, leia a documentação oficial atual. Procure por API, MCP, exportação, webhook e integrações. Escolha o primeiro caminho desta lista que a ferramenta oferecer:

| Ordem | Caminho | Como funciona |
|---|---|---|
| 1 | API oficial ou servidor MCP oficial | Uma rotina lista as reuniões novas e baixa cada transcrição |
| 2 | Webhook de reunião encerrada | A ferramenta avisa, e a rotina busca aquela transcrição |
| 3 | Integração que salva numa pasta (Drive, por exemplo) | A ferramenta grava lá, e a rotina lê a pasta |
| 4 | Exportação manual | Alguém baixa e solta numa pasta de entrada |

Anote no contrato o endereço da página consultada e a data. Se a documentação não disser como listar e ler transcrições, diga isso à pessoa e use o caminho 4. Não invente endpoint, parâmetro nem nome de ferramenta de API.

## 3. Levar ao repositório

A rotina precisa rodar num lugar que não seja o computador de alguém.

| Onde roda | Para quem | Observação |
|---|---|---|
| Rotina agendada do próprio serviço do repositório (GitHub Actions) | Quem tem o banco no GitHub e não tem servidor | Não precisa de máquina ligada. O token fica nos segredos do repositório. Use `modelos/rotina-github-actions.yml` |
| Servidor ou máquina sempre ligada | Quem já tem um | Agendamento do sistema. Token, cursor e log ficam fora do repositório |
| Rotina agendada do agente | Quem usa um agente com conector para a ferramenta | Mais simples de montar, e depende do agente estar disponível |

O script que conversa com a ferramenta é escrito por você, a partir da documentação dela, e fica em `operacao/rotinas/`. Teste com a pessoa numa execução manual antes de agendar.

**Autorização.** Cada pessoa autoriza a própria conta, pelo fluxo oficial da ferramenta. Não peça senha. O token nunca aparece no chat, no repositório nem na linha de comando.

**Sem disco persistente.** Numa rotina do serviço do repositório não há onde guardar o cursor. O próprio repositório faz esse papel: a rotina olha quais IDs já existem em `meetings/` e busca só o que falta ou mudou.

## Contrato recomendado

- Um arquivo por gravação: `meetings/AAAA-MM/AAAA-MM-DD--titulo-curto--id.txt`.
- Cabeçalho: Título, Data, Fonte (ferramenta e conta) e ID da gravação. Se a ferramenta informar quando a gravação foi criada e atualizada, inclua. Se não informar, omita.
- Falas com o identificador de quem fala que a ferramenta fornecer. Não invente nomes para os participantes.
- Reprocessar reescreve o mesmo arquivo, localizado pelo ID. Duas gravações da mesma reunião continuam separadas.
- Só entram reuniões finalizadas, com transcrição, da conta combinada e a partir de uma data combinada. Histórico inteiro só depois de revisar o volume.
- Gravação sem transcrição é ignorada até ser atualizada na origem.
- Cada mês tem só as transcrições. Resumos e índices paralelos ficam de fora.
- A rotina grava só em `meetings/`, com a mensagem de commit `fontes: sync meetings`.
- A falha de uma conta não trava as outras.

## Exclusão

- Combine um marcador no título, por exemplo `[PRIVADO]`, aplicado antes de a rotina importar.
- O filtro roda sobre a listagem, antes de baixar o conteúdo. Título e conteúdo excluídos não vão nem para o log.
- Marcar depois de publicado não apaga cópias nem histórico. Nesse caso é preciso remover o arquivo de propósito, inclusive do servidor de memória.
- Mantenha uma lista de IDs ignorados para o que deve sair de vez.

## Cuidados

- Os participantes precisam saber que a reunião é gravada e que entra na memória.
- Reuniões de RH, saúde e jurídico ficam de fora.
- Reunião mostra o que foi dito. Só vira decisão com registro de aprovação.
- Um token de conta costuma expor todas as gravações daquela conta. A curadoria é feita pelo filtro, pela data de início e pela lista de ignorados.
