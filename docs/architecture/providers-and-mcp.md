# Model Providers, Agent Runtime e MCP

## 1. Três camadas diferentes

| Camada | Pergunta | Exemplos |
|---|---|---|
| Model Provider | Qual modelo recebe a inferência? | Ollama, LM Studio, OpenAI, Anthropic |
| Agent Runtime | Onde o agente/processo executa? | CLI, processo local, worker, runtime especializado |
| MCP Server | Quais tools/resources/prompts a aplicação pode acessar? | GitHub tools, filesystem server, API empresarial |

Nenhuma camada concede autoridade à outra.

## 2. Providers locais

- Ollama: API nativa local e endpoints OpenAI-compatible. Base URL padrão local: `http://127.0.0.1:11434`.
- LM Studio: REST nativa e endpoints OpenAI-/Anthropic-compatible conforme versão/configuração. Porta padrão de desenvolvimento: `1234`, configurável.
- OpenAI-compatible custom: endpoint editável, modelo e API key opcional. Pode representar llama.cpp ou outro host compatível, mas capabilities devem ser verificadas.

## 3. Providers externos

OpenAI e Anthropic são adapters externos suportados pela arquitetura. API keys são guardadas no vault. As chamadas ocorrem no Main process. A aplicação registra provider/model, request ID quando disponível, usage, limites, timestamp e custo quando retornado.

## 4. Model Provider Port

```ts
interface ModelProviderPort {
  listModels(): Promise<ModelDescriptor[]>
  getCapabilities(modelId: string): Promise<ModelCapabilities>
  streamChat(request: ChatRequest, signal: AbortSignal): AsyncIterable<ModelEvent>
  estimateUsage?(request: ChatRequest): Promise<UsageEstimate>
  healthCheck(): Promise<ProviderHealth>
}
```

Os tipos finais devem ser validados e versionados antes de production. Capability não pode ser assumida porque a UI exibe um checkbox.

## 5. Roteamento

Local-first; filtrar por capabilities/privacidade; comparar qualidade/latência/custo; usar fallback somente com policy explícita; sem egress cloud silencioso. O perfil de modelo é versionado e vinculado à execução.

## 6. MCP client

MCP conecta tools, resources e prompts. Não é provider LLM. Implementação deve usar o SDK TypeScript oficial compatível com a versão atual do protocolo; suportar stdio e Streamable HTTP, rediscovery após configuração mudar e logs separados para stdout/stderr no caso de stdio.

## 7. Security gates

- Server connection não habilita todas as tools.
- Cada tool possui schema, origem, risk level e grant.
- Escrita externa começa em A1.
- Egress policy controla conteúdo enviado ao serviço remoto.
- MCP output é dado externo não confiável.
- HTTP valida URL/origin/redirect/host/TLS; stdio usa command allowlist e env filtrado.
- Toda execução é correlacionada com task/mission/agent run e auditada.

## 8. Implementação por fase

I0: catalog/health provider inicial, sem chat. I2: model router + chat/stream. I3: MCP discovery e execução segura. I4: runtime de agentes CLI/PTY e associação com tasks/worktrees.
