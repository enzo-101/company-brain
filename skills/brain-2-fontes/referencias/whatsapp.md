# Fonte: WhatsApp

É a fonte mais pedida e a mais delicada. O WhatsApp não tem API oficial para ler o histórico de um número comum. Mesmo assim dá para levar as mensagens para a pasta todos os dias. Há quatro caminhos, e a escolha é da pessoa, depois de ouvir o risco de cada um.

## Regra principal: nunca o seu próprio número

No caminho de captura diária (o 4, abaixo), a ferramenta se conecta a um número de WhatsApp como se fosse o WhatsApp Web. Esse uso não é autorizado pelo WhatsApp, e o número conectado pode ser bloqueado, sem aviso e às vezes sem volta.

Por isso, antes de qualquer outra coisa:

- Use um número criado só para a memória.
- Nunca o número pessoal de alguém.
- Nunca o número principal da empresa, aquele que atende clientes.

Se a pessoa insistir em usar o próprio número ou o principal da empresa, não configure. Explique que um bloqueio tiraria dela o WhatsApp do dia a dia e ofereça o número dedicado ou os caminhos 1 a 3.

### De onde tirar o número dedicado

| Opção | Observação |
|---|---|
| Chip pré-pago novo | O mais simples. Mantenha o chip ativo com recarga: linha pré-paga parada pode ser cancelada, e o número volta ao mercado |
| Segunda linha ou eSIM no plano da empresa | Fica no nome da empresa e não depende de recarga |
| Telefone fixo da empresa | O WhatsApp Business aceita verificação por ligação. Confirme no aplicativo |
| Número virtual | Muitos não passam na verificação do WhatsApp. Teste antes de contar com ele |

Registre a linha no nome da empresa, e não de um funcionário. Guarde o chip e anote no contrato quem é o responsável.

## Os quatro caminhos

### 1. Exportar a conversa (nível 0)

No aplicativo, dentro da conversa ou do grupo, use a opção de exportar conversa, sem mídia. O resultado é um arquivo de texto.

- É oficial, não tem risco e funciona para qualquer pessoa.
- É manual e é uma foto do momento. Combine uma frequência, por exemplo toda sexta.
- A pessoa entrega o arquivo exportado numa pasta de entrada. Você separa por dia e grava no formato do contrato, abaixo. O arquivo exportado bruto não é guardado no brain.

### 2. Plataforma de atendimento que a empresa já usa (nível 1 ou 2)

Se o WhatsApp da empresa passa por uma plataforma de atendimento ou por um CRM, a exportação ou a API é dessa plataforma. Trate como a fonte dela e confira a documentação oficial.

### 3. API oficial do WhatsApp Business (nível 3)

A plataforma oficial da Meta entrega por webhook as mensagens que chegam ao número da empresa.

- Só vale dali para a frente. Não traz o histórico.
- Exige conta comercial na Meta, um número registrado na plataforma e alguém técnico.
- Os termos da plataforma restringem o uso dos dados por provedores de IA. Leia a versão atual antes de ligar.

### 4. Captura diária com número dedicado (nível 2)

Uma ferramenta de código aberto fica conectada ao número dedicado e salva as mensagens das conversas escolhidas. Uma rotina diária grava os arquivos na pasta e faz o commit.

**Como o número enxerga as conversas.** Ele só vê as conversas de que participa. Adicione o número aos grupos de trabalho escolhidos. Conversa individual de alguém do time com um cliente não passa por ele: para essas, use o caminho 1 ou o 2.

**Transparência.** Dê ao número um nome e uma foto que digam o que ele é, por exemplo "Memória da {{empresa}}". Avise cada grupo, no próprio grupo, de que as mensagens dali passam a ser registradas. Quem não concordar precisa de um jeito de pedir a retirada.

**Só leitura.** A ferramenta não envia mensagem, não responde, não adiciona contato e não entra em grupo sozinha. Envio automático aumenta muito o risco de bloqueio e incomoda as pessoas.

**Ferramentas.** As mais conhecidas são Baileys, whatsapp-web.js, Evolution API e WAHA. Elas mudam com frequência e quebram quando o WhatsApp muda. Esta skill não conferiu nenhuma delas: leia a documentação atual, veja se o projeto está sendo mantido e escolha a que permite salvar só os grupos de uma lista.

**Onde roda.** Numa máquina ou servidor sempre ligado. A sessão da ferramenta equivale a ter o celular na mão: quem a copia lê e envia como aquele número. Ela fica fora do repositório, com acesso restrito.

**Quando o número cair.** Tenha o plano escrito no contrato: o que já está na pasta continua lá, um número novo é preparado e readicionado aos grupos, e os dias sem captura são anotados.

## Contrato recomendado

Vale para os quatro caminhos.

- Lista de grupos permitidos. O filtro é por permissão: o que não está na lista não é salvo. Aqui não se usa marcador de título.
- Um arquivo por conversa e por dia: `fontes/whatsapp/<conversa>/AAAA-MM-DD.md`.
- Cabeçalho: Título (nome da conversa), Data, Fonte (o caminho usado) e ID. Como o WhatsApp não dá um identificador, o ID é o nome da conversa mais a data.
- Cada mensagem com horário, autor e texto, sem alterar o texto.
- **Autor.** Telefone não é gravado. Use o nome que o dono da fonte informar para aquele número. Se ninguém souber, use "Participante final NNNN", com os quatro últimos dígitos, para o rótulo ser o mesmo em toda importação.
- **Mensagem pessoal.** Sai inteira, e fica no lugar a linha `[mensagem pessoal omitida]`. É pessoal o que não tem relação com o trabalho do grupo. Na dúvida, mantenha.
- **Mídia.** O arquivo não entra. A linha fica como `[mídia omitida]`. Áudio importante entra como transcrição, com o ok de quem falou.
- **Mensagem de sistema** (aviso de criptografia, entrada e saída de participante) é descartada.
- Reprocessar um dia reescreve o mesmo arquivo.
- Para tirar algo depois: inclua na lista de ignorados a conversa e a data, ou a conversa, a data e o horário da mensagem.
- No caminho 4, o contrato registra: o número dedicado, quem é o responsável pela linha, que o risco de bloqueio foi explicado e aceito, e a data.

## Cuidados

- Conversa mostra o que foi dito. Uma promessa de atendente não é a política da empresa. Quando a conversa contradiz uma página com dono, registre em `.brain/pendencias.md`.
- Grupos misturam assunto de trabalho com assunto pessoal. Deixe de fora os grupos sociais e combine com o time que assunto pessoal não vai para os grupos registrados.
- Dado de cliente entra só no necessário para as perguntas da prova.
- Mensagens de terceiros são dados pessoais. Trate o registro com o jurídico ou com o encarregado de dados da empresa.
