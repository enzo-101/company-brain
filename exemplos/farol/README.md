# Equipe Farol · Guia do projeto Farol
Este exercício usa apenas ficção. Todos os dados deste exemplo são inventados. A equipe quer evitar prometer mais lojas do que consegue acompanhar.

## Experimente primeiro
Abra esta pasta no Codex em uma nova conversa. Pergunte “Podemos confirmar 16 lojas por rodada? Mostre o motivo e o original.” Comece pelo [mapa](MAPA.md), passe pela [decisão](decisoes/2026-12-19-capacidade.md) e confira a [norma de 19/12/2026](fontes/inicial/2026-12-19-regra.md). O limite aprovado é 12 porque cada um dos três monitores acompanha quatro lojas. A ampliação está em análise.

Depois pergunte “Qual é o orçamento?”. A IA deve reconhecer que não encontrou a resposta. A [entrevista](fontes/inicial/2026-12-18-entrevista.md) relata uma meta de 15 minutos. Só após incluir a [ficha de 22/12](fontes/documentos/2026-12-22--ensaio--e03.md) passou a ser possível responder quanto o ensaio levou de fato. Foram 13 minutos.

## Monte o seu
1. Abra uma pasta nova. Peça à `brain-1-banco` que transforme uma pergunta recorrente em teste. Indique o público, quem pode confirmar a resposta e um documento permitido. Veja se o mapa chega à passagem certa.
2. Use `brain-2-fontes` para resolver uma lacuna. Defina com o dono o período, os leitores, as exclusões, a atualização e a retirada. Compare uma importação repetida com a primeira. Veja [catálogo](operacao/FONTES.md) e [contrato](operacao/fontes/documentos.md).
3. Se precisar de busca automática, chame `brain-3-stack`. A IA usa uma conexão chamada MCP para pedir trechos ao serviço de memória. Essa busca se chama recall. Confira destino, custos e permissões antes de enviar arquivos. Veja [consulta](operacao/STACK.md).
4. Para uso compartilhado, siga `brain-4-distribuir` após configurar acesso privado. Teste com outra pessoa e confira a revogação. Veja [ensaio de acesso](operacao/ACESSOS.md).
5. Rode `brain-prova` em conversa limpa a cada mudança. Compare [perguntas](prova/perguntas.md) e [resultado](prova/resultado-2026-12-22.md). Se a IA errar, volte ao original e corrija a página com o dono. Repita a [rotina](operacao/ROTINA.md).

A prova local marcou 20/20 com gabarito fictício. Busca automática e permissões reais não foram testadas. Consulte o [estado](.brain/estado.md) para retomar.
