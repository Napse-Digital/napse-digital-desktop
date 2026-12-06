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
  github: {
    status: () => Promise<GitHubAuthStatus>
    configure: (input: { clientId: string }) => Promise<void>
    startDeviceFlow: () => Promise<GitHubDeviceFlowStart>
    pollDeviceFlow: () => Promise<GitHubDeviceFlowPoll>
    disconnect: () => Promise<void>
    repositories: () => Promise<GitHubRepositorySummary[]>
  }
  providers: {
    list: () => Promise<ProviderSummary[]>
    save: (input: ProviderInput) => Promise<ProviderSummary>
    test: (providerId: string) => Promise<ProviderHealth>
  }
  shell: { openExternal: (url: string) => Promise<void> }
}


export interface GitHubAuthProfile {
  userId: number
  login: string
  connectedAt: string
  accessTokenExpiresAt: string
  refreshTokenExpiresAt?: string
}
export interface GitHubAuthStatus {
  configured: boolean
  clientId: string | null
  connected: boolean
  profile: GitHubAuthProfile | null
}
export interface GitHubDeviceFlowStart {
  userCode: string
  verificationUri: string
  expiresAt: string
  intervalSeconds: number
}
export type GitHubDeviceFlowPoll =
  | { status: 'pending'; retryAfterSeconds: number; expiresAt: string }
  | { status: 'authorized'; profile: GitHubAuthProfile }
export interface GitHubRepositorySummary {
  id: number
  name: string
  fullName: string
  owner: string
  private: boolean
  installationId: number
  permissions: Record<string, string>
}
