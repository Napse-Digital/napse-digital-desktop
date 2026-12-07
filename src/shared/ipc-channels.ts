export const IPC = {
  appVersion: 'app:version',
  workspaceSelect: 'workspace:select',
  workspaceInitialize: 'workspace:initialize',
  workspaceCurrent: 'workspace:current',
  gitStatus: 'git:status',
  tasksList: 'tasks:list',
  tasksCreate: 'tasks:create',
  tasksUpdateStatus: 'tasks:update-status',
  intakePreview: 'intake:preview',
  providersList: 'providers:list',
  providersSave: 'providers:save',
  providersTest: 'providers:test',
  shellOpenExternal: 'shell:open-external'
} as const
