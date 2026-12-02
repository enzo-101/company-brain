# Contrato da fonte: {{nome}}

- **Dono da fonte:**
- **Ok do dono:** {{nome}} em {{AAAA-MM-DD}}
- **Sistema de origem:**
- **Nível de conexão:** 0 manual · 1 rotina do agente · 2 script com cursor · 3 webhook
- **Entra a partir de:** {{AAAA-MM-DD}}
- **Frequência:**

## O que entra

## O que nunca entra

{{Canais, pastas e tipos de conteúdo excluídos. Marcador de exclusão, por exemplo `[PRIVADO]` no título, aplicado sobre a lista de nomes, antes de abrir o conteúdo.}}

## Formato

- **Onde cai:** {{`meetings/AAAA-MM/` para reuniões, `fontes/<fonte>/` para as outras}}
- **Nome do arquivo:** `AAAA-MM-DD--titulo-curto--id.ext`
- **Identificador estável:** {{o que garante que reprocessar reescreve o mesmo arquivo}}
- **Cabeçalho de cada arquivo:** Título, Data, Fonte, ID

## Operação

- **Onde fica a credencial:** {{fora do repositório. No nível 0, não há}}
- **Onde ficam cursor e log:** {{fora do repositório. No nível 0, não há}}
- **Lista de ignorados:** `operacao/fontes/{{nome}}-ignorados.txt`
- **Como remover um item:** incluir o ID na lista de ignorados, apagar o arquivo e apagar o documento no banco de recall
- **Retenção:** {{por quanto tempo, contado de quando}}

## Riscos aceitos

{{Só quando o caminho está fora dos termos de uso da fonte: o risco explicado, quem aceitou, a data, e a conta ou o número dedicado que está sendo usado.}}

## Como entra no recall

{{Preenchido na etapa 3: banco, etiquetas e quando a carga roda.}}

## O que este sync não faz

{{Não resume, não atribui nome a quem fala, não junta gravações, não decide.}}

## Pessoas avisadas

{{Quem foi avisado de que este conteúdo entra na memória, quando e como.}}

## Teste de chegada

- **Pergunta:**
- **Resposta a partir dos arquivos:**
- **Data:**

## Limitações conhecidas

