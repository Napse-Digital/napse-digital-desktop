export type TaskStatus = 'backlog' | 'ready' | 'in_progress' | 'blocked' | 'review' | 'done' | 'cancelled'
export type TaskPriority = 'urgent' | 'high' | 'medium' | 'low' | 'none'

export interface TaskRecord {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  projectId?: string
  assignee?: { type: 'human' | 'agent'; id: string; label?: string }
  labels: string[]
  acceptanceCriteria: string[]
  canComplete: boolean
  createdAt: string
  updatedAt: string
  sourcePath: string
}

export interface GitStatus {
  root: string
  branch: string
  isClean: boolean
  staged: string[]
  unstaged: string[]
  untracked: string[]
  ahead: number
  behind: number
}

export interface WorkspaceInfo {
  path: string
  name: string
  napseInitialized: boolean
}

export type ProviderKind = 'ollama' | 'lmstudio' | 'openai' | 'anthropic' | 'openai-compatible'
export interface ProviderInput {
  id: string
  name: string
  kind: ProviderKind
  baseUrl: string
  defaultModel?: string
  enabled: boolean
  apiKey?: string
}
export interface ProviderSummary extends Omit<ProviderInput, 'apiKey'> {
  apiKeyConfigured: boolean
  local: boolean
}
export interface ProviderHealth {
  providerId: string
  ok: boolean
  checkedAt: string
  message: string
  models?: string[]
}

export type IntakeRiskLevel = 'low' | 'medium' | 'high' | 'critical'
export type DeliveryProfile = 'rapid' | 'standard' | 'strict'
export type PullRequestDisposition = 'none' | 'draft' | 'required' | 'multi_repo'
export type IntakeChangeKind = 'code' | 'documentation' | 'configuration' | 'infrastructure' | 'data' | 'operations'
export type IntakeEnvironment = 'local' | 'development' | 'staging' | 'production'
export type IntakeSource = 'chat' | 'desktop' | 'cli'
export type IntakeQualityGate = 'QG0' | 'QG1' | 'QG1b' | 'QG2' | 'QG3' | 'QG4' | 'QG5'
export type IntakeApprovalRequirement = 'create_work_items' | 'human_review' | 'merge' | 'production_deploy' | 'cross_repository_integration'

export interface IntakeTaskProposal {
  task_key: string
  repository: string
  title: string
  objective: string
  context?: string
  change_kind?: IntakeChangeKind
  acceptance_criteria: string[]
  dependencies?: string[]
  risk_level?: IntakeRiskLevel
  delivery_profile?: DeliveryProfile
  pr_disposition?: PullRequestDisposition
  target_environment?: IntakeEnvironment
  quality_profile_id?: string
  labels?: string[]
}

export interface IntakePreviewRequest {
  mission_title: string
  mission_objective: string
  source?: IntakeSource
  tasks: IntakeTaskProposal[]
}

export interface IntakePlannedTask {
  task_key: string
  repository: string
  title: string
  objective: string
  context: string
  change_kind: IntakeChangeKind
  acceptance_criteria: string[]
  dependencies: string[]
  risk_level: IntakeRiskLevel
  target_environment: IntakeEnvironment
  requested_delivery_profile: DeliveryProfile
  effective_delivery_profile: DeliveryProfile
  requested_pr_disposition: PullRequestDisposition
  effective_pr_disposition: PullRequestDisposition
  quality_profile_id: string
  labels: string[]
  required_quality_gates: IntakeQualityGate[]
  required_human_approvals: IntakeApprovalRequirement[]
  auto_merge_eligible: boolean
  auto_merge_authorized: false
  policy_adjustments: string[]
}

export interface IntakePlan {
  mission_id: string
  mission_title: string
  mission_objective: string
  source: IntakeSource
  repositories: string[]
  parallel_groups: string[][]
  required_human_approvals: IntakeApprovalRequirement[]
  tasks: IntakePlannedTask[]
  policy_version: string
  project_target: 'org:Napse-Digital/project:1'
}

export interface IntakePreview {
  preview_id: string
  created_at: string
  plan_hash: string
  plan: IntakePlan
  repository_access_status: 'not_checked'
  project_access_status: 'not_checked'
  commit_requires_approval: true
}

export interface NapseBridge {
  app: { version: () => Promise<string> }
  workspace: {
    select: () => Promise<WorkspaceInfo | null>
    initialize: () => Promise<WorkspaceInfo | null>
    current: () => Promise<WorkspaceInfo | null>
  }
  git: { status: () => Promise<GitStatus | null> }
  tasks: {
    list: () => Promise<TaskRecord[]>
    create: (input: { title: string; description?: string; priority?: TaskPriority; acceptanceCriteria?: string[] }) => Promise<TaskRecord>
    updateStatus: (input: { id: string; status: TaskStatus }) => Promise<TaskRecord>
  }
  intake: {
    preview: (input: IntakePreviewRequest) => Promise<IntakePreview>
  }
  providers: {
    list: () => Promise<ProviderSummary[]>
    save: (input: ProviderInput) => Promise<ProviderSummary>
    test: (providerId: string) => Promise<ProviderHealth>
  }
  shell: { openExternal: (url: string) => Promise<void> }
}
