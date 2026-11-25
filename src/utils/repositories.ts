import type { Repository, RepositorySort } from '../types/github'

export function getFeaturedRepository(repositories: Repository[]) {
  return repositories.reduce<Repository | undefined>((featured, repository) => {
    if (!featured || repository.stargazers_count > featured.stargazers_count)
      return repository
    return featured
  }, undefined)
}

export function sortRepositories(
  repositories: Repository[],
  sort: RepositorySort,
) {
  return [...repositories].sort((first, second) => {
    if (sort === 'stars')
      return second.stargazers_count - first.stargazers_count
    if (sort === 'name') return first.name.localeCompare(second.name)
    return Date.parse(second.updated_at) - Date.parse(first.updated_at)
  })
}

export function filterRepositories(repositories: Repository[], query: string) {
  const normalizedQuery = query.toLocaleLowerCase('pt-BR')
  return repositories.filter((repository) => {
    const searchableText = `${repository.name} ${repository.description ?? ''} ${repository.language ?? ''}`
    return searchableText.toLocaleLowerCase('pt-BR').includes(normalizedQuery)
  })
}
