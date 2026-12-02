# Hindsight: instalação, espaço no servidor e MCP

Hindsight é um servidor de memória de código aberto, com licença MIT, que também tem versão na nuvem. Ele guarda (`retain`), busca (`recall`) e raciocina sobre o que guardou (`reflect`), e expõe tudo por MCP.

Os comandos abaixo vieram da documentação oficial, versão 1.3, lida em dezembro de 2026. Leia a versão atual antes de rodar: https://hindsight.ai/oss e https://github.com/vectorize-io/hindsight. Se houver diferença, vale a documentação.

## Subir o servidor

### Na nuvem

Crie a conta no serviço Hindsight Cloud e gere uma chave de API no painel. A base da API é `https://api.hindsight.vectorize.io`. Não há nada para instalar. O pagamento é por uso.

### Local, em Docker

Precisa de Docker e de uma chave de um provedor de modelo de linguagem, já definida numa variável de ambiente:

```bash
docker run -it --pull always --name hindsight --restart unless-stopped \
  -p 8888:8888 -p 9999:9999 \
  -e HINDSIGHT_API_LLM_API_KEY=$OPENAI_API_KEY \
  -v hindsight-data:/home/hindsight/.pg0 \
  images.hindsight.ai/hindsight:latest
```

- API em `http://localhost:8888`, painel em `http://localhost:9999`.
- Para outro provedor, use também `HINDSIGHT_API_LLM_PROVIDER` (por exemplo `anthropic` ou `ollama`).
- O endereço da imagem já mudou entre versões. Copie o do README atual.

### Em servidor próprio

O repositório traz um `docker compose` com Postgres externo e um chart de Helm. Além de subir o serviço, é preciso HTTPS na frente e autenticação ligada (abaixo). Isso é trabalho para alguém técnico.

## Ligar a autenticação

Vem desligada por padrão. Antes de qualquer acesso de fora da máquina:

```bash
export HINDSIGHT_API_TENANT_EXTENSION=hindsight_api.extensions.builtin.tenant:ApiKeyTenantExtension
export HINDSIGHT_API_TENANT_API_KEY=<chave longa e aleatória>
```

Os clientes passam a enviar `Authorization: Bearer <chave>`. Sem chave ou com chave errada, o servidor responde 401.

Essa extensão usa uma chave única para o servidor. Chave por pessoa exige a nuvem, uma camada na frente ou uma extensão própria. Confira na documentação antes de prometer.

## Espaços no servidor

- O Hindsight chama o espaço de "bank". Cada um é isolado: um não enxerga os dados do outro.
- É criado sozinho na primeira gravação. Também dá para criar antes: `hindsight bank create <espaço> --mission "<missão>"`.
- O nome não pode ter `/` nem caracteres de controle.
- A missão orienta o que guardar (`retain_mission`) e como responder (`reflect_mission`).
- A lista `mcp_enabled_tools` do espaço limita quais ferramentas o MCP expõe.

## MCP

O servidor expõe MCP em `/mcp`. O nome do espaço vai no caminho (`/mcp/<espaço>/`) ou no cabeçalho `X-Bank-Id`.

### Claude Code

```bash
claude mcp add --transport http memoria http://localhost:8888/mcp \
  --header "Authorization: Bearer $CHAVE_DA_MEMORIA" \
  --header "X-Bank-Id: <espaço>"
```

Para liberar o `recall` sem confirmação, inclua `mcp__memoria__recall` na lista de permissões permitidas das configurações do Claude Code.

### Claude Desktop

No arquivo de configuração do aplicativo:

```json
{
  "mcpServers": {
    "memoria": {
      "url": "http://localhost:8888/mcp",
      "headers": {
        "Authorization": "Bearer <chave>",
        "X-Bank-Id": "<espaço>"
      }
    }
  }
}
```

### Codex

Em `~/.codex/config.toml`:

```toml
[mcp_servers.memoria]
url = "https://<endereço>/mcp/<espaço>/"
bearer_token_env_var = "CHAVE_DA_MEMORIA"
enabled_tools = ["recall", "get_document", "list_documents", "get_bank"]

[mcp_servers.memoria.tools.recall]
approval_mode = "approve"
```

Na nuvem, troque `http://localhost:8888` pela base da nuvem e confirme o endereço do MCP no painel.

Aplicativos de conversa na web também aceitam conectores MCP remotos, mas os requisitos de autenticação variam. Confira na ajuda do aplicativo antes de prometer.

## Ferramentas que importam

| Ferramenta | O que faz | Quem deve ter |
|---|---|---|
| `recall` | Devolve as memórias mais próximas da pergunta. Não escreve resposta | Todos |
| `get_document`, `list_documents`, `get_bank` | Leitura | Todos |
| `reflect` | Raciocina em ciclo e devolve uma resposta | Opcional |
| `retain`, `sync_retain` | Guarda. `sync_retain` espera terminar | Só quem carrega |
| `delete_document` | Apaga um documento e as memórias ligadas a ele | Só quem cuida |
| `clear_memories`, `delete_bank` | Apagam tudo | Só quem cuida, com ok explícito |

## Carregar

- Campos do `retain`: `content` (obrigatório), `context`, `timestamp` em ISO 8601 (quando o fato aconteceu), `tags`, `metadata` e `document_id`.
- O `retain` é assíncrono. Para conferir logo em seguida, use `sync_retain` ou espere a operação terminar.
- Cada `retain` chama o modelo de linguagem para extrair fatos. Carga grande custa: comece com poucos arquivos.
- Não foi confirmado se gravar de novo com o mesmo `document_id` substitui o anterior. Por segurança, apague o documento antigo antes de carregar a versão nova.
- Existe um envio de arquivo inteiro (`POST /files/retain`). Os detalhes não foram lidos.
- Não foi encontrado conector pronto de pasta ou repositório para o servidor. A sincronização é chamar `retain`. A lista de integrações do projeto cita ferramentas de automação: confira antes de escrever a rotina.

## Buscar

- `recall`: `query` (obrigatório), `max_tokens` (padrão 4096), `budget` (`low`, `mid`, `high`), `types`, `tags` e `tags_match`.
- Use `tags` para restringir a páginas, a uma fonte ou a conteúdo interno.

## Remover

Para atender a um pedido de exclusão: apague o arquivo na pasta, registre o identificador na lista de ignorados da fonte e rode `delete_document` no servidor. Só o primeiro passo não basta.
