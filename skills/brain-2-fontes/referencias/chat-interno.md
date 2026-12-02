# Fonte: chat interno (Slack, Teams e parecidos)

## O que faz sentido trazer

Canais de trabalho escolhidos pelo dono, onde decisões e combinados acontecem: o canal do projeto, o canal de avisos, o canal com o cliente. Mensagem direta e canal privado ficam de fora.

## Caminhos

- **Nível 0:** exportar o canal pela ferramenta, se o plano permitir, ou copiar as conversas importantes.
- **Nível 1:** uma rotina do agente lê, pelo conector, só os canais combinados.
- **Nível 2:** um script com cursor por canal, usando a API oficial.

Confira na documentação da ferramenta o que o plano da empresa permite exportar.

## Contrato recomendado

- Um arquivo por canal e por dia: `fontes/chat/<canal>/AAAA-MM-DD.jsonl` ou `.md`.
- Cada mensagem com horário, autor, texto e a conversa a que pertence.
- Reprocessar um dia reescreve o mesmo arquivo.
- Reações, mensagens de sistema e anexos ficam de fora.

## Cuidados

- Chat é a fonte mais informal. Mostra o que foi dito, e raramente o que foi decidido. Quando uma conversa fecha uma decisão, o certo é alguém escrever a página em `decisoes/` e apontar para a conversa.
- O time precisa saber quais canais entram na memória. Diga isso na descrição do canal.
- Muito volume com pouco conteúdo piora a busca. Comece por um ou dois canais.
