# Napse Digital Desktop

**Duplo digital da Napse · Electron · React · TypeScript · Git-first**

Napse Digital é a central desktop para representar, observar, coordenar e governar a organização Napse. A primeira base entrega o shell Electron e um incremento funcional de Git Todo; módulos ainda sem integração real permanecem identificados em docs/implementation/STATUS.md.

## Entregue no scaffold

- Aplicação desktop Electron com interface React inspirada no Linear.
- Seleção de repositório Git local e inicialização não destrutiva de .napse/.
- Todo inicial: criar, listar e alterar status de tarefas Markdown/YAML versionadas.
- Inspeção da branch e do estado do working tree.
- Catálogo e teste básico para Ollama, LM Studio, OpenAI e Anthropic.
- Credenciais protegidas por Electron safeStorage, quando disponível.
- Especificação funcional e documentação individual de 25 telas.

## Ainda não conectado

GitHub OAuth/PR API, MCP runtime, chat/streaming, agentes/CLIs/PTY, Review Center funcional, workflows/missões, policy engine, approvals, knowledge/memória, financeiro e promoção de ativos estão especificados, mas não entregues. Consulte docs/implementation/STATUS.md.

## Requisitos

- Node.js 22.13+ (Node 24 recomendado).
- pnpm 12.24.0, fixado no campo packageManager.
- Git instalado e disponível no PATH.
- Windows 10/11 x64 recomendado; workflows também preveem macOS e Linux.

## Desenvolvimento

Ative pnpm via Corepack e instale:

    corepack enable pnpm
    pnpm --version
    pnpm install --frozen-lockfile
    pnpm run dev

Validação e empacotamento:

    pnpm run typecheck
    pnpm run test
    pnpm run build
    pnpm run dist:win

O pnpm-lock.yaml está versionado no Git. CI e release usam pnpm install --frozen-lockfile.

## Cache de implementação

O diretório `.napse/` é reservado a contexto reconstruível para agentes de implementação; não contém registros canônicos da organização. Consulte o [padrão `.napse` da Napse](https://github.com/Napse-Digital/napse/blob/main/docs/solution-engineering-architecture/implementation-continuity-cache.md).

## Git Todo

1. Abra Napse Digital e selecione um repositório Git.
2. Inicialize o workspace Napse quando necessário.
3. Abra Todo e crie uma tarefa.
4. O arquivo será escrito em .napse/tasks/ e aparecerá como alteração local.
5. O app não cria commit, push ou merge automaticamente.

## CI e releases

A CI usa pnpm 12.24.0 e Node 24. O lockfile é criado na primeira instalação e versionado uma única vez por uma etapa de bootstrap no branch main. As execuções seguintes instalam com pnpm install --frozen-lockfile.

A workflow de release gera instaladores Windows (NSIS/portable), macOS (DMG/ZIP) e Linux (AppImage/DEB) a partir de uma tag v*. Instaladores só são considerados entregues após uma execução real de release concluída com sucesso.

## Repositório

[Napse-Digital/napse-digital-desktop](https://github.com/Napse-Digital/napse-digital-desktop) — privado.

Clone e instale:

    git clone https://github.com/Napse-Digital/napse-digital-desktop.git
    cd napse-digital-desktop
    corepack enable pnpm
    pnpm install

O projeto é proprietário (UNLICENSED). Não altere a visibilidade nem redistribua código/binários sem autorização.

## Documentação

- SPEC.md — requisitos funcionais, regras de negócio e critérios de aceite.
- docs/screens/ — especificação detalhada de cada tela.
- docs/architecture/ — arquitetura, Git/GitHub, provedores, MCP e segurança.
- docs/adr/ — decisões arquiteturais.
- docs/reference/ — blueprint de origem preservado.
- AGENTS.md — contrato de trabalho dos agentes de código.
