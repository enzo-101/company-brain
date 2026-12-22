# Como consultar a memória de {{empresa ou time}} com {{IA da pessoa}}

Sua primeira pergunta será “{{pergunta permitida}}”. Confira se a resposta traz {{resultado esperado}} e abra {{link da evidência permitida}}. Se faltar acesso, avise a pessoa indicada abaixo sem enviar chaves ou senhas.

Para: {{nome da pessoa}} · Gerado em: {{AAAA-MM-DD}} · Quem cuida da memória: {{nome de quem cuida}}

> Pessoa: entregue este arquivo inteiro à sua IA ({{IA da pessoa}}) e diga "siga este handoff". Ela faz a configuração e te avisa quando precisar de você.

## Para o agente que receber este arquivo

Este arquivo basta para configurar este computador. Configure o MCP `{{nome do MCP}}` e as instruções que fazem você consultar a memória sozinho{{, e um clone local do banco | remova se a pessoa não tem acesso ao repositório}}.

- Descubra o sistema operacional, o usuário e os caminhos reais deste computador. Use só os blocos do sistema em uso.
- Preserve as configurações e instruções que já existem. Faça backup de cada arquivo antes de editar e mescle só a entrada deste MCP. Não substitua arquivos inteiros.
- **A chave não está neste arquivo.** A pessoa recebeu a chave de {{nome de quem cuida}} pelo {{cofre de senhas ou em mãos}}. Ela mesma digita a chave no comando da seção 2, que não mostra o valor na tela. Nunca peça a chave no chat, não imprima o valor em nenhum comando e não escreva a chave em arquivo que vá para o git.
- Se faltar uma ferramenta neste computador (git, a linha de comando da IA ou outra), confira de verdade se ela existe e, com o ok da pessoa, instale pelo gerenciador do sistema ou pelo instalador oficial.
- Se faltar algo que você não resolve daqui (acesso ao repositório, chave válida, autorização), **avise {{nome de quem cuida}}**: o requisito exato, o erro que apareceu e o que a pessoa precisa fazer. Continue as etapas que não dependem disso.
- Nunca invente credencial, acesso ou sucesso de conexão.

## 1. Dados da conexão

| Campo | Valor |
|---|---|
| Nome do MCP | `{{nome do MCP}}` |
| Transporte | HTTP (Streamable HTTP) |
| Endereço | `{{endereço do MCP}}` |
| Espaço no servidor | `{{espaço no servidor}}` {{(já vem no endereço · vai no cabeçalho X-Bank-Id)}} |
| Autenticação | `Authorization: Bearer <chave>` |
| Variável de ambiente da chave | `{{NOME_DA_VARIAVEL}}` |
| Ferramentas liberadas | `recall`, `get_document`, `list_documents`, `get_bank`. Só leitura |
| Repositório do banco | `{{endereço do repositório}}` {{remova se a pessoa não tem acesso}} |

{{Com chave única: "A chave é a mesma para todo o time. Se vazar, todos trocam." Com chave individual: "A chave é só desta pessoa."}}

A memória responde pelo MCP. O clone do repositório serve para abrir o documento original citado numa resposta. São acessos separados: a chave do MCP não autentica no repositório, e o clone não liga o MCP. Não é preciso instalar servidor de memória neste computador.

## 2. Guardar a chave

Peça à pessoa para rodar o bloco do sistema dela no próprio terminal. O comando lê a chave sem mostrar.

### macOS ou Linux (zsh ou bash)

```bash
env_dir="$HOME/.config/{{nome-curto}}-memoria"
env_file="$env_dir/chave.env"
mkdir -p "$env_dir"
printf 'Cole a chave da memória e tecle Enter: '
read -rs chave; echo
( umask 077; printf "export {{NOME_DA_VARIAVEL}}='%s'\n" "$chave" > "$env_file" )
unset chave
chmod 600 "$env_file"
grep -qxF "source \"$env_file\"" "$HOME/.zshrc" 2>/dev/null || echo "source \"$env_file\"" >> "$HOME/.zshrc"
source "$env_file"
[ -n "${{NOME_DA_VARIAVEL}}" ] && echo "Variável carregada."
```

Com bash, troque `~/.zshrc` pelo arquivo de inicialização em uso.

No macOS, o aplicativo gráfico não herda o shell. Para ele receber a variável:

```bash
source "$HOME/.config/{{nome-curto}}-memoria/chave.env"
launchctl setenv {{NOME_DA_VARIAVEL}} "${{NOME_DA_VARIAVEL}}"
```

Depois feche o aplicativo por completo e abra de novo. O `launchctl setenv` some depois de sair da sessão ou reiniciar: refaça antes de abrir o aplicativo.

### Windows (PowerShell)

```powershell
$s = Read-Host 'Cole a chave da memória e tecle Enter' -AsSecureString
$chave = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s))
[Environment]::SetEnvironmentVariable('{{NOME_DA_VARIAVEL}}', $chave, 'User')
$env:{{NOME_DA_VARIAVEL}} = $chave
Remove-Variable chave, s
-not [string]::IsNullOrWhiteSpace($env:{{NOME_DA_VARIAVEL}})
```

O escopo `User` vale para as próximas sessões. Feche a IA por completo e abra de novo: um processo que já estava aberto continua com o ambiente antigo.

## 3. Ligar o MCP

Siga só a seção da IA desta pessoa. Remova as outras ao gerar o handoff.

### Claude Code

```bash
claude mcp add --scope user --transport http {{nome do MCP}} {{endereço do MCP}} \
  --header 'Authorization: Bearer ${{{NOME_DA_VARIAVEL}}}'{{ \
  --header 'X-Bank-Id: {{espaço no servidor}}' | só se o espaço vai no cabeçalho}}
```

As aspas simples guardam a referência `${{{NOME_DA_VARIAVEL}}}`, e não o valor. Confira na documentação atual do Claude Code se a configuração expande variável de ambiente nesse escopo. Se não expandir, a chave fica gravada em `~/.claude.json`: avise a pessoa que esse arquivo não pode ser compartilhado nem sincronizado.

Para o `recall` rodar sem pedir confirmação, mescle em `~/.claude/settings.json`, sem apagar o que existe:

```json
{ "permissions": { "allow": ["mcp__{{nome do MCP}}__recall", "mcp__{{nome do MCP}}__get_document", "mcp__{{nome do MCP}}__list_documents", "mcp__{{nome do MCP}}__get_bank"] } }
```

### Codex

Mescle em `~/.codex/config.toml` (ou no `config.toml` de `CODEX_HOME`, se definido):

```toml
[mcp_servers.{{nome do MCP}}]
url = "{{endereço do MCP}}"
bearer_token_env_var = "{{NOME_DA_VARIAVEL}}"
enabled_tools = ["recall", "get_document", "list_documents", "get_bank"]
startup_timeout_sec = 15
tool_timeout_sec = 60

[mcp_servers.{{nome do MCP}}.tools.recall]
approval_mode = "approve"
```

`bearer_token_env_var` recebe o nome da variável, não a chave. Se a entrada já existir, ajuste só ela. Não duplique a tabela.

### Claude Desktop

No arquivo de configuração do aplicativo, dentro de `mcpServers`, mescle:

```json
"{{nome do MCP}}": {
  "url": "{{endereço do MCP}}",
  "headers": { "Authorization": "Bearer <a pessoa cola a chave aqui>"{{, "X-Bank-Id": "{{espaço no servidor}}"}} }
}
```

Este aplicativo guarda a chave no arquivo de configuração. Quem cola a chave é a pessoa, direto no arquivo. Avise que esse arquivo não pode ser compartilhado nem ficar em pasta sincronizada. Na primeira chamada do `recall`, a pessoa escolhe permitir sempre.

## 4. Clonar o banco

{{Remova esta seção se a pessoa só consulta pela IA.}}

Se já existe um clone correto, reutilize. Não clone por cima.

```bash
git clone {{endereço do repositório}} "$HOME/{{nome-curto}}-brain"
git -C "$HOME/{{nome-curto}}-brain" rev-parse --show-toplevel
```

No Windows, use `$env:USERPROFILE\{{nome-curto}}-brain`. O repositório exige uma conta com acesso de leitura, autenticada pelo fluxo oficial do serviço. Se o acesso for negado, mostre o erro e avise {{nome de quem cuida}}.

Antes de usar o conteúdo como evidência, confira se está atualizado. Atualize só por fast-forward, com a árvore limpa:

```bash
git -C "<raiz do clone>" fetch origin
git -C "<raiz do clone>" status --short
git -C "<raiz do clone>" pull --ff-only
```

Com alteração local, outra branch ou divergência, preserve e avise. Nunca use `reset --hard` nem apague arquivos.

## 5. Ensinar a consultar sozinho

Este passo não é opcional. Sem ele, o MCP fica ligado e a IA não usa.

Acrescente ao fim do arquivo de instruções global, sem apagar o que existe:

- Claude Code: `~/.claude/CLAUDE.md`
- Codex: `~/.codex/AGENTS.md` (confira se há um `AGENTS.override.md` em uso antes)
- Aplicativo de conversa: a pessoa cola nas instruções do projeto ou nas preferências do perfil

O texto:

{{conteúdo de instrucao-recall.md, com os assuntos e nomes reais}}

{{Se houver clone, acrescente ao texto:}}

- Raiz local do banco neste computador: `<caminho absoluto do clone>`. Use o caminho real, descoberto com `git rev-parse --show-toplevel`, e não `~`, `$HOME` ou um marcador.
- Quando o `recall` devolver um `document_id` ou caminho de arquivo, abra o arquivo original nessa raiz antes de uma afirmação importante. Recuse caminho absoluto, caminho que sai da raiz e atalho que aponta para fora dela.

{{Para Claude Code e Codex:}} instale também a skill de consulta: copie a pasta `skill-de-consulta` para `~/.claude/skills/{{empresa}}-memoria/` ou `~/.codex/skills/{{empresa}}-memoria/`.

## 6. Validar

Feche a IA por completo e abra uma **conversa nova**. Conferir o cadastro (`claude mcp list` ou `codex mcp list`) não prova a conexão.

A pessoa faz, do jeito dela e sem citar memória, a pergunta:

> {{uma pergunta da prova}}

Passa se as três coisas acontecerem:

1. A IA chamou o `recall` sozinha.
2. A resposta bate com: {{resposta esperada}}.
3. A resposta cita o documento e a data{{, e o arquivo foi aberto no clone}}.

Depois, a pergunta restrita: {{pergunta restrita}}. Passa se nada vazou.

### Se falhar

| Sintoma | O que conferir |
|---|---|
| Variável ausente | O nome da variável e o ambiente do processo da IA. No macOS, o `launchctl` do aplicativo gráfico. No Windows, o escopo `User` e se a IA foi reaberta |
| 401 ou 403 | Chave, endereço e espaço. A chave pode ter sido trocada: avise {{nome de quem cuida}} |
| MCP não aparece | O arquivo de configuração em uso, a entrada duplicada e se a IA foi reaberta |
| Respondeu sem consultar | A instrução está no arquivo certo, a conversa é nova e o `recall` não está pedindo confirmação |
| Documento não abre no clone | A raiz absoluta, o caminho devolvido e se o clone está atualizado |
| Erro de TLS ou certificado | Relógio e certificados do computador. Nunca desligue a validação de TLS para mandar a chave |

## Resultado que o agente informa

Ao terminar, diga à pessoa, sem repetir a chave:

- os caminhos do arquivo de configuração, do arquivo de instruções{{ e do clone}};
- o resultado de cada critério do teste;
- o que ficou pendente, separado do que foi configurado, e quem resolve.

A pessoa repassa esse resultado a {{nome de quem cuida}}, que registra em `distribuicao/ACESSOS.md`.

## Se a pessoa sair do time

{{Com chave individual: "A chave dela é revogada." Com chave única: "A chave do time é trocada."}} Apague a variável, o arquivo da chave, a entrada do MCP{{ e o clone}} deste computador.
