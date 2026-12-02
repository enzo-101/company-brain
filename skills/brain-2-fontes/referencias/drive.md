# Fonte: Drive e documentos

Vale para Google Drive, OneDrive, SharePoint e pastas locais.

## O que faz sentido trazer

Pastas escolhidas pelo dono: políticas, procedimentos, propostas aprovadas, atas. O drive inteiro não é fonte: tem rascunho, duplicata e versão vencida.

## Caminhos

- **Nível 0:** a pessoa copia os arquivos para `fontes/drive/<pasta>/`.
- **Nível 1:** uma rotina do agente lê, pelo conector, as pastas combinadas e grava os arquivos novos ou alterados.

## Contrato recomendado

- Texto entra convertido para Markdown, com o endereço do original no cabeçalho.
- Cabeçalho: título, endereço do original, dono do documento, data da última alteração, ID do arquivo.
- O original continua sendo a verdade. A cópia serve para busca e traz a data em que foi tirada.
- PDF digitalizado e imagem entram com descrição e etiquetas. Diga no arquivo que é uma descrição.

## Antes de trazer, resolva as versões

Este é o problema mais comum da fonte. Para cada assunto com mais de um arquivo (`politica_v2`, `politica_final`, `politica_final_agora_vai`):

1. Pergunte ao dono qual está valendo.
2. Traga só essa como vigente.
3. As outras ficam de fora, ou vão para `legado/` se o histórico importa.

Se o dono não sabe qual vale, registre em `.brain/pendencias.md` e não traga nenhuma como vigente.

## Cuidados

- Confira quem pode ver a pasta de origem. Uma pasta aberta "para qualquer pessoa com o link" pode conter o que não deveria circular.
- Planilha com número que muda fica na origem. Veja `planilhas-e-bi.md`.
