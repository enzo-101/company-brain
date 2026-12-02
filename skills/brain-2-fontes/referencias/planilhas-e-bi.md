# Fonte: planilhas, ERP e BI

Regra: número que muda não é copiado para a memória. A memória guarda onde consultar, como o número é definido e por que ele mudou.

## O que registrar em `empresa/onde-consultar.md`

Para cada número que as perguntas da prova pedem:

| Campo | Exemplo |
|---|---|
| Número | Faturamento mensal por loja |
| Onde vive | Painel "Vendas", aba "Por loja" |
| Como é calculado | Valor faturado menos devoluções |
| Quem tem acesso | Gerentes e diretoria |
| Atualização | Diária, às 6h |
| Dono da definição | Financeiro |

## Como a IA chega ao número

- Se o sistema tem conector ou servidor MCP, ligue na IA ao lado do MCP da memória.
- Se não tem, a IA responde onde consultar e quem tem acesso. Ela não chuta o número.

## O que entra na memória

- A definição de cada métrica, no glossário.
- Fechamentos que não mudam mais, como o resultado de um mês encerrado, com a data.
- A explicação de uma variação: o que aconteceu, quando, e a fonte.

## Cuidados

- Duas áreas com definições diferentes para a mesma métrica é um conflito. Registre em `.brain/pendencias.md` e peça que o dono decida.
- Planilha copiada para a memória envelhece no dia seguinte e vira a "fonte que mente".
