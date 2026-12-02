# Outro servidor de memória

Se a empresa já usa outro servidor, ele serve desde que atenda a este contrato. Leia a documentação oficial dele e preencha cada linha antes de seguir. Esta skill não conferiu os comandos de nenhum outro servidor: não presuma.

| Precisa ter | Por quê | Como este servidor faz |
|---|---|---|
| MCP por HTTP | É por onde a IA se conecta | |
| Uma ferramenta de busca que devolve trechos com a origem | É o `recall`. Sem a origem não há citação | |
| Uma forma de gravar com identificador de documento, data e etiquetas | Para carregar, atualizar e filtrar | |
| Uma forma de apagar por documento | Para corrigir e para atender a pedidos de exclusão | |
| Isolamento por espaço, banco ou projeto | Para separar o conteúdo restrito | |
| Autenticação | Para ninguém de fora ler | |
| Lista de ferramentas permitidas por cliente ou por espaço | Para dar só leitura a quem só consulta | |

Se faltar a busca com origem, o isolamento ou a autenticação, não use esse servidor para o company brain. Diga isso à pessoa e ofereça o caminho do Hindsight.

No resto da etapa, onde a skill fala em `retain`, `recall` e `delete_document`, use os equivalentes do servidor e anote os nomes em `operacao/STACK.md`. A instrução de recall ativo precisa citar o nome real da ferramenta de busca.
