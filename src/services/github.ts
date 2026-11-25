import type { Profile, Repository } from '../types/github'

export const REPOSITORIES_PER_PAGE = 100
const apiUrl = 'https://api.github.com'

export class GitHubError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'GitHubError'
    this.status = status
  }
}

function getErrorMessage(status: number, resource: 'profile' | 'repositories') {
  if (status === 404) {
    return resource === 'profile'
      ? 'Não encontramos esse usuário no GitHub. Confira o nome e tente de novo.'
      : 'Esses repositórios não estão disponíveis. Tente buscar o perfil novamente.'
  }
  if (status === 403 || status === 429) {
    return 'O GitHub bloqueou novas consultas por enquanto. Aguarde alguns minutos e tente de novo.'
  }
  return 'Não foi possível consultar o GitHub agora. Tente de novo em alguns instantes.'
}

async function request<Type>(
  path: string,
  resource: 'profile' | 'repositories',
  signal: AbortSignal,
): Promise<Type> {
  const response = await fetch(`${apiUrl}${path}`, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!response.ok)
    throw new GitHubError(
      response.status,
      getErrorMessage(response.status, resource),
    )
  return response.json() as Promise<Type>
}

export function getProfile(username: string, signal: AbortSignal) {
  return request<Profile>(
    `/users/${encodeURIComponent(username)}`,
    'profile',
    signal,
  )
}

export function getRepositories(
  username: string,
  page: number,
  signal: AbortSignal,
) {
  const params = new URLSearchParams({
    sort: 'updated',
    per_page: String(REPOSITORIES_PER_PAGE),
    page: String(page),
  })
  return request<Repository[]>(
    `/users/${encodeURIComponent(username)}/repos?${params}`,
    'repositories',
    signal,
  )
}
