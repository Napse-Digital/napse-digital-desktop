# Napse Digital Desktop — estado do projeto (cache)

**Snapshot:** 2026-12-28  
**Repositório:** Napse-Digital/napse-digital-desktop  
**Main baseline:** eb39f669fe2760da8d6a4e358aeddc9f346535fc

## Propósito

Aplicação Electron/React/TypeScript para representar, observar, coordenar e governar o trabalho da Napse.

## Implementado no scaffold

- Shell Electron, seleção de repositório Git, workspace local e status Git.
- Inicialização básica e Todo Markdown/YAML, com criação/listagem/transição local.
- Catálogo/teste básico de providers e vault de credenciais.
- Módulos de GitHub OAuth/PR APIs, MCP runtime, agentes/CLI/PTY, chat/streaming, policy/approvals, Projects/Missions e Knowledge/Memory ainda não estão totalmente implementados; veja STATUS.md.

## Fronteira .napse

A inicialização cria somente o cache de implementação. Não cria organização, projetos, missões, decisões, policies, eventos ou organization.yaml.

**Bloqueio conhecido:** Todo ainda lê/escreve em .napse/tasks, embora essa pasta esteja reservada ao cache. A autoridade/localização dos registros canônicos Todo não foi decidida; resolver antes de expandir o módulo.
