# Implementation Status — 0.1 scaffold

> Status reflete somente o código deste repositório local em 26/11/2026. Um requisito documentado não é uma funcionalidade entregue.

| Módulo | Estado | Evidência no scaffold |
|---|---|---|
| G0 Reality Baseline / NAF audit | Não executado nesta entrega | Inventário técnico de repos, branches, deploys, segredos/integrações e assets históricos ainda é gate antes de reutilizar NAF/runtime existente. |
| Electron shell | Parcial implementado | `src/main/index.ts`, `src/preload/index.ts`, `electron.vite.config.ts` |
| Navegação | Parcial implementado | Sidebar e páginas com estados documentados |
| Workspace Git | Implementado básico | Selecionar repo e persistir workspace local |
| Inicialização `.napse/` | Implementado básico | `src/main/services/workspace.ts` |
| Todo Markdown/YAML | Implementado básico | create/list/update-status em `src/main/services/tasks.ts` |
| Git status | Implementado básico | `src/main/services/git.ts` |
| Teste de provider | Implementado básico | `src/main/services/providers.ts` |
| Vault de secrets | Implementado básico | `src/main/services/vault.ts` usando safeStorage |
| Configuração provider | Implementado básico | providers padrão e save local; sem chat/model routing |
| GitHub OAuth e PR APIs | Não implementado | Documentado em SPEC / UI-24 |
| Review Center funcional | Não implementado | Tela/contrato documentados |
| MCP client runtime | Não implementado | Dependência prevista; integração e segurança pendentes |
| Agent runtime, CLI e PTY | Não implementado | Contratos/documentação definidos |
| Agent chat/streaming | Não implementado | Dependente de model router e agent runtime |
| Projects/Missions/Workflows | Não implementado | Modelo/estados e telas especificados |
| Approval/Policy Engine | Não implementado | Regras normativas; motor ainda pendente |
| Knowledge/Context/Memória | Não implementado | Arquitetura e tela especificadas |
| Finance/Quality/Assets | Não implementado | Telas e requisitos documentados |

## Limitações conhecidas

- Ainda não há `package-lock.json`.
- O scaffold não foi instalado/compilado nesta execução; o ambiente não concluiu consulta ao npm registry. Verifique `npm install`, `npm run typecheck` e `npm run build` na máquina de desenvolvimento/CI.
- A integração GitHub exige registrar GitHub App, habilitar Device Flow e configurar Client ID e permissões mínimas. Não distribuir a private key; usar access/refresh tokens no vault local.
- `safeStorage` depende de suporte do sistema operacional/secret service. Se indisponível, operações de credenciais devem ser bloqueadas.
- Os health checks atuais são conectividade simples; não comprovam que todos os recursos de inferência, tools ou streaming funcionam.
- As páginas ainda não conectadas exibem estados de módulo documentado, não dados simulados.

## Critério para atualizar status

Marcar módulo como implementado somente quando código, integração real, testes, documentação da tela e critérios de aceite correspondentes estiverem demonstrados. Registrar testes executados, ambiente, versão, fixtures e limitações.
