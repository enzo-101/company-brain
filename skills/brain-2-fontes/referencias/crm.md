# Fonte: CRM

O CRM tem dois tipos de conteúdo, e eles vão para lugares diferentes.

## Número e status: consultar na origem

Valor do funil, etapa de cada negócio, responsável e previsão mudam todo dia. Não copie para a memória.

- Registre em `empresa/onde-consultar.md`: qual relatório ou filtro, quem tem acesso e como cada métrica é definida.
- Se o CRM tem conector ou servidor MCP, ligue esse conector direto na IA, ao lado do MCP da memória. A IA busca o motivo na memória e o número no CRM.
- Nas páginas de cliente, escreva "status mora no CRM" e não duplique.

## Narrativa: entra na memória

Notas de reunião, motivo de perda, objeções, combinados e mudanças de etapa com comentário explicam o porquê.

- **Nível 0:** exportar notas e atividades de um período.
- **Nível 1:** uma rotina do agente lê pelo conector e grava um arquivo por negócio ou por cliente.
- **Nível 3:** webhook em mudança de etapa, gravando a data, a etapa anterior, a nova e o comentário.

## Contrato recomendado

- Um arquivo por evento: `fontes/crm/<cliente>/AAAA-MM-DD--evento--id.md`.
- Cabeçalho: cliente, negócio, data do evento, autor da nota, ID no CRM.
- Só os campos de texto combinados. Campo de contato pessoal (telefone, e-mail, documento) fica de fora, salvo necessidade real.

## Cuidados

- Um CRM sujo vira memória suja. Antes de automatizar, pergunte ao dono quais campos o time preenche de verdade.
- Nota de vendedor é relato. Condição comercial só vale com proposta ou aprovação registrada.
