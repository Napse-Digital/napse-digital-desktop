# G0 — Reality Baseline & Asset Audit

**Audit date:** 2026-12-02  
**Scope:** GitHub-visible state of Agentoria, Napse, NAF, Chavess and supporting repositories  
**Status:** PARTIAL — G0 exit criteria are not met  
**Purpose:** establish an evidence-backed starting point for automating the existing chain from editorial production through Napse client delivery. This is an audit record, not authorization to merge, publish, deploy, contact customers or alter external accounts.

## 1. Executive result

The required building blocks already exist across repositories. They are not yet connected as one operational pipeline.

The correct integration point is **Napse Digital Desktop**, whose product specification defines Git as the source of truth, GitHub as a connected system, and Projects/Missions/Workflows, Review, Policy/Approval, Knowledge and Asset Registry as progressively delivered modules.

Do not turn NAF into the company operating system, Chavess into a general-purpose business orchestrator, or Agentoria into a Napse sales/implementation repository:

- **Agentoria** owns research, theses, editorial intelligence, media/IP and editorial approval.
- **Media Intelligence Engine** supplies media observations and format/profile intelligence to Agentoria through explicit, traceable handoffs.
- **NAF SDK** owns generic agent/workflow execution capabilities.
- **Chavess** remains a specialized software-engineering harness/toolkit, optionally exposed to NAF through an adapter.
- **Napse Digital Desktop** is the human control plane and organizational operating surface.
- **Napse delivery** owns the client lifecycle: Demanda → Discovery → Mapeamento → Análise econômica → Arquitetura → Implementação → Avaliação → Deploy → Operação gerenciada.

## 2. GitHub repository inventory

The following repositories were visible to the connected GitHub account during this audit.

| Repository | Default branch | Observed state | Relevance |
|---|---|---|---|
| `gabriel-slchaves/agentoria` | `main` | Open PR #9 | Research, theses, editorial assets and domain skills |
| `Agentoria-Business/bot-instagram` | `main` | Open PR #2 | Media Intelligence Engine |
| `Napse-Digital/Naf-Sdk` | `codex/backend-cli-mcp-ci-memory` | Open PR #6; multiple F4 branches | Generic agent/workflow runtime |
| `gabriel-slchaves/chavess` | `main` | No open PR/issues returned by the queried GitHub searches | Specialized engineering harness |
| `Napse-Digital/napse-digital-desktop` | `main` | No open PR/issues returned by the queried GitHub searches | Intended organizational control plane |
| `Napse-Digital/napse-foundations` | `main` | No open PR/issues returned by the queried GitHub searches | Napse positioning, offer, brand and website foundations |
| `Napse-Digital/landing-page` | `main` | Public repository | Napse website implementation |
| `gabriel-slchaves/vault-knowledge` | `main` | Repository visible; expected file paths were not resolvable in this audit | Knowledge repository; structure/source-of-truth role remains unverified |

This inventory is limited to connected GitHub metadata and inspected files. It does not prove the state of local worktrees, deployments, external services, secrets, or unlisted repositories.

## 3. Agentoria — editorial and research

### Confirmed in repository

- `README.md` defines Agentoria as research, investigation and intellectual-property production.
- Official research programs and thesis statuses are explicitly distinguished.
- `scripts/README.md` defines the asset library by program and thesis, including the E01–E05 Duplo Digital series and other research packages.
- `governance/PROTOCOL.md` permits autonomous execution of delegable research/editorial work, while reserving thesis-status changes, institutional positions and external publication/distribution for explicit human decisions.
- Open PR [#9 — deepwork skill system](https://github.com/gabriel-slchaves/agentoria/pull/9) contains eight domain skills and the Deep Work session protocol. The PR states that review is pending and does not claim runtime integration with NAF.

### Existing editorial-intelligence work recovered from prior project context

The Agentoria Editorial Intelligence v0.1.0 specification already defines:

1. ingestion;
2. interpretation;
3. diagnosis;
4. refinement and approval;
5. channel segmentation;
6. channel-specific direction;
7. visual decomposition;
8. research/evaluation;
9. production planning;
10. human evaluation.

Its modules are Editorial Analyst, Visual Director and Visual Researcher, sharing an Editorial Design System. The planned production-tool capabilities are ComfyUI, Recraft, Firefly, Runway and Kling. These tools must remain replaceable adapters, not become the editorial system's decision logic.

**Repository gap:** this audit did not locate a canonical committed copy of that v0.1.0 skill/specification or conclusively identify the current editorial calendar file. The historical 27-item calendar from 2026-09-15–2026-10-14 must not be silently treated as the current calendar. Persist and reconcile the latest approved calendar before scheduling or generating production work.

### Required boundaries

- Editorial production may be automated internally.
- Human review remains required at the defined editorial/quality gates.
- External publication and institutional statements remain explicitly authorized actions.
- Facts, interpretations, hypotheses and official positions remain separate data classes.

## 4. Media Intelligence Engine

Repository: [Agentoria-Business/bot-instagram](https://github.com/Agentoria-Business/bot-instagram)

### Confirmed

- Feed Scout has an executable Playwright/LangGraph cycle against a local fixture.
- Jobs, retries, leases, checkpoints, observations, candidates, reports and a local dashboard are documented.
- Profile Monitor and Discovery Radar have separate intake paths.
- The knowledge adapter is independent of the destination vault.

Open PR [#2](https://github.com/Agentoria-Business/bot-instagram/pull/2) adds browser retention and the results dashboard. Its description reports CI success on commit `6fdb137e81fc31a1cc5a21cac385539dabd2aefa`; this audit did not independently re-run that workflow.

### Hard production blockers

- Live automated Instagram access remains blocked pending express, verifiable Meta authorization and a compatible authorized provider.
- No scraping, private endpoints, CAPTCHA bypass or anti-detection workaround is an acceptable substitute.
- Automated speech-to-text and validated visual/video understanding are not implemented.
- Automatic social publication is not implemented.
- The fixture tests prove the deterministic workflow, not live Instagram access.

### Handoff

The MIE may provide observations, candidate formats, profile analyses and evidence to Agentoria's editorial workflow. Every observation must retain provenance and distinguish observation from inference/hypothesis. It must not silently write into or redefine Agentoria's thesis/calendar authority.

## 5. NAF SDK and Chavess

### NAF SDK

- The README and product/architecture context define NAF as the generic framework for creating, composing, executing and evaluating agents.
- The current GitHub default branch is `codex/backend-cli-mcp-ci-memory`, not `main`.
- Open PR [#6 — immutable execution context and policy invoker](https://github.com/Napse-Digital/Naf-Sdk/pull/6) is scoped to F4.1. It describes typed immutable context, strict validation, policy hooks and typed execution results. CI is described as pending in the PR body.
- F4 SDK skills and workflow runtime remain staged work; Agentoria's eight domain skills are not the six generic SDK skills.
- The current repository context explicitly places Chavess behind an optional adapter rather than making it a dependency for research, media or operations agents.

### Chavess

- The inspected README describes a local-first engineering control plane for projects, missions, tasks, runs, quality gates and memory.
- Chavess is a specialized software-engineering toolkit. It is not the NAF runtime and must not become the generic business-operations workflow engine.

### Required integration rule

Reuse NAF only after the Napse Digital G0 asset audit has compared the actual repository/branch state, contracts, tests and dependencies. Reuse Chavess only for coding/engineering capabilities exposed through an explicit NAF adapter.

## 6. Napse Digital Desktop — control plane

Repository: [Napse-Digital/napse-digital-desktop](https://github.com/Napse-Digital/napse-digital-desktop)

The README and `docs/implementation/STATUS.md` identify the product as the Git-first organizational digital twin and human control plane.

### Implemented in the inspected scaffold

- Electron/React shell and basic navigation;
- local Git workspace selection and non-destructive `.napse/` initialization;
- Markdown/YAML Todo create/list/status operations;
- Git status inspection;
- basic provider catalog/health checks and local credential protection.

### Not implemented according to the current status document

- G0 reality baseline/NAF audit;
- GitHub OAuth and PR APIs;
- functional Review Center;
- MCP client runtime;
- agent runtime, CLI/PTY and chat/streaming;
- Projects/Missions/Workflows;
- Approval/Policy Engine;
- Knowledge/Context/Memory;
- Finance/Quality/Asset Registry.

The product SPEC already defines the intended increment sequence I0–I8 and epics E0–E14. Therefore, do not create a parallel orchestration product. Extend this control plane and its canonical Git contracts.

## 7. Napse commercial and delivery model

The existing offer/briefing establishes engineering and implementation as the initial commercial model: the customer owns business rules and process operation; Napse owns technical engineering and contracted technical maintenance/evolution.

The already-defined delivery lifecycle is:

1. Demanda
2. Discovery
3. Mapeamento
4. Análise econômica
5. Arquitetura
6. Implementação
7. Avaliação
8. Deploy
9. Operação gerenciada

Reusable components, agents, workflows, connectors, tests and playbooks should be extracted when repetition and evidence justify it. A single client implementation is not automatically a validated product asset.

The first useful operating slice should connect a real demand to a bounded discovery, implementation mission, acceptance criteria, evidence, approval, deployment record and managed-operation handoff. It should not promise autonomous external commitments.

## 8. Proposed cross-domain flow (reusing existing decisions)

```text
MEDIA SIGNALS / SOURCES
        |
        v
AGENTORIA RESEARCH & THESIS
        |
        v
EDITORIAL CALENDAR
        |
        v
EDITORIAL ANALYST
        |
        v
VISUAL DIRECTOR + VISUAL RESEARCHER
        |
        v
PRODUCTION PLAN / HUMAN REVIEW
        |
        v
APPROVED DISTRIBUTION ASSETS
        |
        |  (separate, attributable commercial handoff;
        |   not automatic mixing of Agentoria and Napse identities)
        v
NAPSE DEMAND INTAKE
        |
        v
DISCOVERY -> MAPPING -> ECONOMICS -> ARCHITECTURE
        |
        v
IMPLEMENTATION -> EVALUATION -> DEPLOY -> MANAGED OPERATION
        |
        v
EVIDENCE + LEARNINGS + REUSABLE ASSET CANDIDATES
        |
        +----> Agentoria: research questions/field evidence (where authorized)
        +----> NAF: reusable generic agent/workflow capabilities
        +----> Napse: delivery playbooks, components and validated assets
```

This is a handoff map, not a claim that the integrations already exist.

## 9. G0 gaps and exit criteria

| Area | Current evidence | Status |
|---|---|---|
| GitHub repository/branch inventory | Partial connected-account inventory and branch metadata | Partial |
| PR/CI state | PR metadata and descriptions inspected; not every check independently queried | Partial |
| Local worktrees and uncommitted changes | Not accessible in this audit | Unknown |
| NAF/Chavess boundary | Product/architecture documents inspected; current local/runtime compatibility still requires tests | Partial |
| Desktop implementation baseline | README, SPEC and implementation status inspected | Partial |
| Editorial calendar and latest Editorial Intelligence artifact | Prior project context recovered; canonical current Git artifact not located | Blocked |
| External deployments and environments | Not inspected | Unknown |
| Secrets/integration grants | No secret values accessed; actual grants not audited | Unknown |
| Notion/Linear and other external source authority | Not audited in this GitHub-only pass | Unknown |
| Client delivery data and live commercial pipeline | No customer data or live CRM inspected | Unknown |

**G0 exit:** NOT PASSED. No runtime, integration, deletion, migration or replacement decision should be justified by this partial audit alone.

## 10. Next execution order

1. **Finish G0:** reconcile local worktrees/HEADs, active PRs and CI, NAF F4 branches, Chavess adapter boundary, Desktop code baseline, external deployments and authoritative sources. Record unknowns rather than guessing.
2. **Close the Agentoria editorial source-of-truth gap:** locate/reconcile the latest approved calendar and commit the existing Editorial Intelligence v0.1.0 specification and its contracts into the Agentoria repository. Review PR #9 without merging it merely because the files exist.
3. **Complete the MIE-to-Agentoria handoff:** use fixture-backed tests and authorized sources only; retain the Meta permission gate; keep publication disabled absent explicit authorization.
4. **Implement Desktop I1 (GitHub & Review Center) and I5 (Mission/Workflow Core + Evaluation) in dependency order**, reusing Git as canonical storage and NAF only after G0.
5. **Represent Napse delivery as a versioned workflow:** Demanda through Operação gerenciada, with explicit state transitions, acceptance criteria, evidence, cost/owner, policy and human approvals.
6. **Run one real, bounded internal vertical slice before client-facing automation.** Then pilot one company implementation with a named human owner, scoped permissions, acceptance evidence and rollback plan.
7. **Promote reusable capabilities only after repeated results and evaluation.** Record provenance, tests/evals, cost, maintenance owner and domain limits.

## 11. Automation and approval policy

May be automated after the relevant contracts and tests exist:
- repository/document inspection and reconciliation;
- editorial classification, research assistance and draft generation;
- visual research and production planning;
- task/mission decomposition and status synchronization;
- implementation, test execution, evidence collection and review preparation;
- delivery reporting and reusable-asset proposals.

Must remain approval-gated unless separately authorized by an explicit policy/grant:
- thesis-status or institutional-position changes;
- external publication, social posting or outbound institutional communication;
- client proposals, pricing/contractual commitments and customer communication;
- production deployment, credential/grant changes, destructive migrations and data export;
- promotion of a candidate into an active organizational capability.

## 12. Audit limitations

This report uses GitHub-connected repository metadata and inspected repository files plus previously established project decisions. It does not claim to have cloned repositories, run local test suites, executed workflows, accessed customer systems, inspected deployment environments, validated credentials, or completed G0. Re-run the relevant checks when those sources become available.
