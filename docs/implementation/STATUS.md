# Implementation Status — 0.1 scaffold

> Status reflete somente o código deste repositório em 26/11/2026. Um requisito documentado não é uma funcionalidade entregue.

| Módulo | Estado | Evidência no scaffold |
|---|---|---|
| G0 Reality Baseline / NAF audit | Não executado | Inventário técnico de repos, branches, deploys, integrações e ativos históricos é gate antes de reutilizar NAF/runtime existente. |
| Electron shell | Parcial implementado | Main, Preload e electron-vite |
| Navegação | Parcial implementado | Sidebar e páginas com estados documentados |
| Workspace Git | Implementado básico | Selecionar repo e persistir workspace local |
| Inicialização .napse/ cache | Implementado básico | README, context/project-state, context/sources, progress e notas locais; não cria registros organizacionais |
| Canonical Todo storage path | Bloqueado por decisão | Scaffold ainda lê/escreve .napse/tasks; conflita com a convenção de cache e requer escolha do repositório/diretório canônico |
| Todo Markdown/YAML | Implementado básico | create/list/update-status |
| Git status | Implementado básico | Serviço Git |
| Teste de provider | Implementado básico | Serviço de provedores |
| Vault de secrets | Implementado básico | safeStorage |
| Configuração provider | Implementado básico | Providers padrão e save local; sem chat/model routing |
| GitHub OAuth e PR APIs | Não implementado | Documentado na SPEC / UI-24 |
| Review Center funcional | Não implementado | Tela/contrato documentados |
| MCP client runtime | Não implementado | Dependência prevista; integração e segurança pendentes |
| Agent runtime, CLI e PTY | Não implementado | Contratos/documentação definidos |
| Agent chat/streaming | Não implementado | Dependente de model router e agent runtime |
| Projects/Missions/Workflows | Não implementado | Modelo/estados e telas especificados |
| Approval/Policy Engine | Não implementado | Regras normativas; motor ainda pendente |
| Knowledge/Context/Memória | Não implementado | Arquitetura e tela especificadas |
| Finance/Quality/Assets | Não implementado | Telas e requisitos documentados |

## Toolchain e validação

- Gerenciador oficial: pnpm 12.24.0 (packageManager), Node.js 22.13+ (Node 24 recomendado).
- Workspace autoriza somente o script de build de electron-winstaller, necessário para o instalador Windows.
- pnpm-lock.yaml está versionado e é aplicado com frozen-lockfile em CI/release.
- A execução final do GitHub Actions (commit 9429a63) passou em instalação frozen, TypeScript strict typecheck, testes unitários e build do bundle Electron (Ubuntu, Node 24, pnpm 12.24.0).
- safeStorage depende de suporte do sistema operacional/secret service. Se indisponível, operações de credenciais devem ser bloqueadas.
- Health checks atuais são conectividade simples; não comprovam inferência, tools ou streaming.
- Páginas sem integração exibem estados de módulo documentado, não dados simulados.

## Critério para atualizar status

Marcar módulo como implementado somente quando código, integração real, testes, documentação da tela e critérios de aceite correspondentes estiverem demonstrados. Registrar testes executados, ambiente, versão, fixtures e limitações.
