import { dialog } from 'electron'
import { access, mkdir, writeFile } from 'node:fs/promises'
import { join, basename } from 'node:path'
import type { WorkspaceInfo } from '../../shared/contracts'
import { getWorkspace, setWorkspace } from './settings'
import { gitRoot, initGitRepo } from './git'

async function exists(path: string): Promise<boolean> {
  try { await access(path); return true } catch { return false }
}

async function isNapseInitialized(root: string): Promise<boolean> {
  const required = [
    join(root, '.napse', 'README.md'),
    join(root, '.napse', 'context', 'project-state.md'),
    join(root, '.napse', 'context', 'sources.yaml')
  ]
  return (await Promise.all(required.map(exists))).every(Boolean)
}

export async function selectWorkspace(): Promise<WorkspaceInfo | null> {
  const result = await dialog.showOpenDialog({
    title: 'Selecionar repositório Git da Napse',
    properties: ['openDirectory', 'createDirectory']
  })
  if (result.canceled || !result.filePaths[0]) return null
  const selected = result.filePaths[0]
  let root: string
  try {
    root = await gitRoot(selected)
  } catch {
    throw new Error('A pasta selecionada não é um repositório Git. Inicialize o Git nela ou selecione um repositório existente.')
  }
  const info: WorkspaceInfo = {
    path: root,
    name: basename(root),
    napseInitialized: await isNapseInitialized(root)
  }
  await setWorkspace(info)
  return info
}

export async function initializeWorkspace(): Promise<WorkspaceInfo | null> {
  const result = await dialog.showOpenDialog({
    title: 'Escolher ou criar pasta do repositório Napse',
    properties: ['openDirectory', 'createDirectory']
  })
  if (result.canceled || !result.filePaths[0]) return null

  let root = result.filePaths[0]
  try { root = await gitRoot(root) } catch { await initGitRepo(root) }

  const napseDir = join(root, '.napse')
  const contextDir = join(napseDir, 'context')
  const tasksDir = join(napseDir, 'tasks')
  await mkdir(contextDir, { recursive: true })
  await mkdir(tasksDir, { recursive: true })

  const generatedOn = new Date().toISOString().slice(0, 10)
  const cacheFiles: Array<[string, string]> = [
    [join(napseDir, 'README.md'), '# Cache de continuidade da implementação\n\nEste diretório é um cache reconstruível para agentes de implementação. Não é fonte de verdade, banco de dados, registro organizacional ou sistema de lifecycle.\n\nConvenção normativa: https://github.com/Napse-Digital/napse/blob/main/docs/solution-engineering-architecture/implementation-continuity-cache.md\n'],
    [join(contextDir, 'project-state.md'), '# Estado do projeto — cache\n\nSnapshot inicial criado em ' + generatedOn + '.\n\nAtualize este arquivo após inspecionar o repositório, branch, commit, documentação, testes e CI. Este arquivo não é fonte de verdade.\n'],
    [join(contextDir, 'sources.yaml'), 'schema_version: 1\nsnapshot:\n  generated_on: "' + generatedOn + '"\n  repository: "' + basename(root) + '"\n  branch: "unverified"\n  commit: "unverified"\nsources: []\n'],
    [join(napseDir, 'progress.md'), '# Handoff de implementação\n\nCache inicializado em ' + generatedOn + '. Revalide as fontes de verdade e o estado real do repositório antes de continuar.\n'],
    [join(tasksDir, 'README.md'), '# Notas locais de implementação\n\nUse apenas para notas temporárias de execução. Não crie aqui registros canônicos de produto, organização, Changes, WorkUnits, políticas ou aprovações. Cada nota deve apontar para sua fonte de verdade.\n']
  ]
  for (const [path, content] of cacheFiles) {
    if (!await exists(path)) await writeFile(path, content, 'utf8')
  }

  const info: WorkspaceInfo = { path: root, name: basename(root), napseInitialized: true }
  await setWorkspace(info)
  return info
}

export async function currentWorkspace(): Promise<WorkspaceInfo | null> {
  const current = await getWorkspace()
  if (!current) return null
  const napseInitialized = await isNapseInitialized(current.path)
  if (napseInitialized !== current.napseInitialized) {
    const refreshed = { ...current, napseInitialized }
    await setWorkspace(refreshed)
    return refreshed
  }
  return current
}
