# Arquitetura do sistema

## 1. Princípio

Napse Digital usa um núcleo comum canônico, projeções especializadas e agentes distribuídos. A UI é uma superfície de observação e controle, não uma fonte de verdade.

## 2. Processos Electron

### Main

Responsável por filesystem, Git, subprocessos, terminal/PTY, provider calls, MCP transports, OAuth, vault, policy enforcement e event capture. Operações longas devem ser assíncronas e canceláveis.

### Preload

Expõe uma API pequena, tipada e allowlisted. Não expõe IPC genérico, Node ou objetos de processo.

### Renderer

React. Responsável por apresentar dados, formular comandos e renderizar streams. Não acessa filesystem, Git, credenciais ou providers diretamente.

## 3. Domínios internos

- Organization & Registry
- Projects & Delivery
- Todo & Missions
- Intelligence & Agents
- Providers & Routing
- MCP & Tools
- Git/GitHub/Review
- Knowledge & Context
- Governance & Approvals
- Results/Evidence/Evaluation
- Quality/Finance/Assets

Cada domínio publica contratos e eventos; módulos da UI não devem implementar regra de negócio duplicada.

## 4. Persistência

Git guarda registros canônicos versionáveis. Arquivos Markdown/YAML são a representação humana/editável; schemas validam forma. Event ledger é append-only. Índices locais podem ser SQLite ou equivalente em incremento futuro, mas são rebuildable. Segredos/preferences de máquina ficam em userData local; segredos criptografados pelo SO.

## 5. Coordenação de agentes

Coordinator recebe objetivo e restrições, resolve entidades/contexto, decompõe em tasks, valida grants e budget, despacha runtime, observa outputs, chama evaluator e prepara evidências/approval. Coordinator não pode conceder grants nem sobrescrever policy.

## 6. Adapter boundaries

- `GitPort`: status, branches, worktrees, diff, commits, safe operations.
- `GitHubPort`: OAuth, repos, issues, PRs, comments, reviews, checks.
- `ModelProviderPort`: catalog, capabilities, chat/stream, embeddings, usage, cancel.
- `McpClientPort`: connect, discover, call tool, read resource, list prompts, disconnect.
- `AgentRuntimePort`: start, send, stream, pause, resume, cancel, inspect.
- `PolicyPort`: evaluate action, authorization grant, approval requirement.
- `EvidencePort`: register, verify hash/ref, attach result.

## 7. Primeira fatia vertical

O incremento 0.1 executa o caminho: App → Main/IPC → workspace Git → `.napse/` → Task Markdown → reload → Git status. A tela de providers testa endpoints. As demais telas são placeholders explícitos, não implementações fake.
