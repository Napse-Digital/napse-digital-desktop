# Napse Digital Desktop

**Duplo digital da Napse · Electron · React · TypeScript · Git-first**

Napse Digital é a central desktop para representar, observar, coordenar e governar a organização Napse. Esta primeira base entrega um scaffold Electron executável e um incremento real de Git Todo. Os demais módulos são especificados e expostos na navegação, mas permanecem explicitamente identificados como não conectados até receberem seus adapters e testes.

## O que existe nesta versão

- Aplicação desktop Electron com interface React compacta, inspirada no Linear.
- Seleção de um repositório Git local.
- Inicialização não destrutiva da estrutura `.napse/`.
- Todo inicial com criação, leitura e mudança de status de tarefas em Markdown/YAML versionado.
- Inspeção de branch e estado do working tree.
- Catálogo inicial de provedores: Ollama, LM Studio, OpenAI e Anthropic.
- Teste de conectividade dos endpoints cadastrados.
- Credenciais enviadas ao processo principal e criptografadas com Electron `safeStorage` quando o sistema operacional oferece suporte.
- Telas e módulos do duplo digital presentes na navegação/documentação, com dependências e estado de implementação explícitos.

## O que ainda não está conectado

GitHub OAuth/PR API, MCP runtime, model chat/streaming, agentes/CLIs/PTY, Review Center funcional, workflows/missões, policy engine completo, approvals, knowledge graph, financeiro e asset promotion estão especificados, mas não devem ser interpretados como entregues nesta base. Consulte `docs/implementation/STATUS.md`.

## Requisitos locais

- Node.js 22.12+ (para tooling do electron-vite 6).
- npm 10+.
- Git instalado e disponível no PATH.
- Windows 10/11 x64 recomendado para o primeiro uso. A configuração de build também prevê macOS e Linux.
- Para testar provedores locais: Ollama ou LM Studio em execução e com servidor HTTP habilitado.

Electron 45.5.0 está fixado no scaffold por ser a versão stable observada em 26/11/2026. Não atualize Electron sem revisar breaking changes e executar a matriz de testes.

## Executar em desenvolvimento

```bash
npm install
npm run dev
```

## Validar e empacotar

```bash
npm run typecheck
npm run build
npm run dist:win
```

Outros alvos:

```bash
npm run dist:mac
npm run dist:linux
```

Os binários gerados ficam em `release/`. O build/assinatura pode exigir dependências e certificados específicos do sistema operacional.

## Começar a usar o Git Todo

1. Abra Napse Digital.
2. Selecione um repositório Git existente ou clique em **Criar workspace Napse**.
3. A inicialização cria `.napse/organization.yaml` e as pastas-base, sem sobrescrever arquivos existentes.
4. Abra **Todo** e crie uma tarefa.
5. O arquivo será escrito em `.napse/tasks/task_*.md`.
6. O estado aparece no módulo **Repositórios** como alteração local.
7. O app não cria commit ou push automaticamente. Revise e faça commit quando decidir.

## GitHub: publicar o projeto

A integração conectada nesta conversa permite ler/alterar conteúdo de repositórios e PRs, mas não disponibiliza uma operação para criar um repositório novo. Depois de criar um repositório privado vazio na organização/conta desejada, execute:

```bash
git init
git add .
git commit -m "chore: bootstrap Napse Digital Desktop"
git branch -M main
git remote add origin https://github.com/OWNER/napse-digital-desktop.git
git push -u origin main
```

Ou, com GitHub CLI autenticado:

```bash
gh repo create napse-digital-desktop --private --source=. --remote=origin --push
```

Não publique este repositório como público sem revisar os dados internos e confirmar o nível de acesso.

## Estrutura

```text
src/
  main/             Electron Main: Git, workspace, providers, vault, IPC
  preload/          API explícita e limitada exposta ao Renderer
  renderer/         React UI
  shared/           Contratos compartilhados e canais IPC
.napse/             Criado dentro do workspace Git, não no código-fonte do app
SPEC.md             Especificação funcional e regras de negócio completas
AGENTS.md           Instruções para modelos locais/agentes de código
 docs/
  screens/          Especificação individual de 25 telas
  architecture/     Arquitetura, Git, providers/MCP e segurança
  implementation/   Incrementos, status e critérios de aceite
  adr/              Decisões arquiteturais versionadas
```

## Fonte de verdade

Git é a fonte canônica dos registros organizacionais e do Todo. A UI não pode depender de um estado em SQLite como única cópia. Preferências locais e secrets são dados da máquina; caches/índices são reconstruíveis. Consulte `docs/architecture/git-and-github.md`.

## GitHub: integração da aplicação

A conexão funcional com GitHub ainda não está implementada nesta base. A SPEC recomenda GitHub App com permissões granulares e Device Flow habilitado (o GitHub documenta esse fluxo para aplicações desktop). A registration deve ser criada pela Napse. O app usa Client ID, armazena access/refresh tokens no cofre local e nunca distribui a private key da GitHub App.

## Integrações: conceitos separados

- **OpenAI/Anthropic/Ollama/LM Studio:** provedores/modelos de inferência.
- **MCP:** protocolo para conectar ferramentas, recursos e prompts locais/remotos.
- **Agent Runtime:** executa processos/agentes de código e registra suas sessões.

Conectar um provider não dá acesso ao Git ou a ferramentas. Conectar um MCP server não habilita automaticamente cada tool. Toda tool e ação mutável passa por autorização.

## Documentação principal

- [`SPEC.md`](SPEC.md) — requisitos e regras de negócio.
- [`docs/reference/NAPSE-DIGITAL-MASTER-IMPLEMENTATION-BLUEPRINT-v0.1.md`](docs/reference/NAPSE-DIGITAL-MASTER-IMPLEMENTATION-BLUEPRINT-v0.1.md) — blueprint de origem preservado sem alterações.
- [`docs/screens/README.md`](docs/screens/README.md) — catálogo de todas as telas.
- [`docs/architecture/system-architecture.md`](docs/architecture/system-architecture.md) — arquitetura.
- [`docs/architecture/providers-and-mcp.md`](docs/architecture/providers-and-mcp.md) — modelos e MCP.
- [`docs/architecture/git-and-github.md`](docs/architecture/git-and-github.md) — Git/GitHub e PR review.
- [`docs/architecture/security-governance.md`](docs/architecture/security-governance.md) — segurança e autonomia.
- [`docs/implementation/STATUS.md`](docs/implementation/STATUS.md) — entregue vs planejado.

## Licença

Código proprietário. Este repositório não concede licença de redistribuição ou uso por terceiros.
