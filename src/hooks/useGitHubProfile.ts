import { useEffect, useRef, useState } from 'react'
import {
  getProfile,
  getRepositories,
  GitHubError,
  REPOSITORIES_PER_PAGE,
} from '../services/github'
import type {
  Profile,
  RepositoryCollection,
  SearchError,
  SearchStatus,
} from '../types/github'

function createEmptyCollection(): RepositoryCollection {
  return { items: [], isLoading: false, error: '', hasMore: false, page: 0 }
}

export function useGitHubProfile() {
  const [status, setStatus] = useState<SearchStatus>('idle')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [error, setError] = useState<SearchError | null>(null)
  const [repositories, setRepositories] = useState(createEmptyCollection)
  const controller = useRef<AbortController | null>(null)
  const lastUsername = useRef('')
  const loadingRepositories = useRef(false)

  useEffect(() => () => controller.current?.abort(), [])

  async function loadRepositories(
    username: string,
    page: number,
    signal: AbortSignal,
  ) {
    if (loadingRepositories.current) return
    loadingRepositories.current = true
    setRepositories((previous) => ({ ...previous, isLoading: true, error: '' }))

    try {
      const items = await getRepositories(username, page, signal)
      if (signal.aborted) return
      setRepositories((previous) => {
        const existingIds = new Set(
          previous.items.map((repository) => repository.id),
        )
        const nextItems =
          page === 1
            ? items
            : [
                ...previous.items,
                ...items.filter(
                  (repository) => !existingIds.has(repository.id),
                ),
              ]
        return {
          items: nextItems,
          page,
          isLoading: false,
          error: '',
          hasMore: items.length === REPOSITORIES_PER_PAGE,
        }
      })
    } catch (caught) {
      if (signal.aborted) return
      const message =
        caught instanceof GitHubError
          ? caught.message
          : 'Não foi possível carregar os repositórios. Confira sua conexão e tente de novo.'
      setRepositories((previous) => ({
        ...previous,
        isLoading: false,
        error: message,
      }))
    } finally {
      if (!signal.aborted) loadingRepositories.current = false
    }
  }

  async function search(username: string) {
    controller.current?.abort()
    const currentController = new AbortController()
    controller.current = currentController
    loadingRepositories.current = false
    lastUsername.current = username
    setStatus('loading')
    setProfile(null)
    setError(null)
    setRepositories(createEmptyCollection())

    try {
      const result = await getProfile(username, currentController.signal)
      if (currentController.signal.aborted) return
      setProfile(result)
      setStatus('success')
      await loadRepositories(result.login, 1, currentController.signal)
    } catch (caught) {
      if (currentController.signal.aborted) return
      const notFound = caught instanceof GitHubError && caught.status === 404
      setError({
        notFound,
        title: notFound
          ? 'Perfil não encontrado'
          : 'Não foi possível buscar o perfil',
        message:
          caught instanceof GitHubError
            ? caught.message
            : 'Não conseguimos acessar o GitHub. Confira sua conexão e tente de novo.',
      })
      setStatus('error')
    }
  }

  function loadMoreRepositories() {
    if (!profile || !controller.current || !repositories.hasMore) return
    void loadRepositories(
      profile.login,
      repositories.page + 1,
      controller.current.signal,
    )
  }

  function retryRepositories() {
    if (!profile || !controller.current) return
    void loadRepositories(
      profile.login,
      repositories.page + 1,
      controller.current.signal,
    )
  }

  function retrySearch() {
    const username = lastUsername.current
    void search(username)
    return username
  }

  return {
    status,
    profile,
    error,
    repositories,
    search,
    retrySearch,
    loadMoreRepositories,
    retryRepositories,
  }
}
