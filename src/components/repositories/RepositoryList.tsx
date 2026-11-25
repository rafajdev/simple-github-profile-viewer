import type { RepositoryCollection, RepositorySort } from '../../types/github'
import { formatNumber } from '../../utils/format'
import { filterRepositories, sortRepositories } from '../../utils/repositories'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { RepositoryCard } from './RepositoryCard'

interface RepositoryListProps {
  collection: RepositoryCollection
  totalCount: number
  filter: string
  sort: RepositorySort
  onFilterChange: (filter: string) => void
  onSortChange: (sort: RepositorySort) => void
  onLoadMore: () => void
}

export function RepositoryList({
  collection,
  totalCount,
  filter,
  sort,
  onFilterChange,
  onSortChange,
  onLoadMore,
}: RepositoryListProps) {
  const visibleRepositories = sortRepositories(
    filterRepositories(collection.items, filter),
    sort,
  )

  function handleSortChange(value: string) {
    if (value === 'updated' || value === 'stars' || value === 'name')
      onSortChange(value)
  }

  return (
    <>
      <div className="repository-tools">
        <label className="filter-input">
          <Icon name="search" />
          <span className="sr-only">Filtrar repositórios carregados</span>
          <input
            value={filter}
            onChange={(event) => onFilterChange(event.target.value)}
            placeholder="Filtrar por nome ou linguagem"
          />
        </label>
        <label>
          <span className="sr-only">Ordenar repositórios</span>
          <select
            value={sort}
            onChange={(event) => handleSortChange(event.target.value)}
          >
            <option value="updated">Mais recentes</option>
            <option value="stars">Mais estrelas</option>
            <option value="name">Nome A–Z</option>
          </select>
        </label>
      </div>
      <p className="results-count">
        {formatNumber(collection.items.length)} de {formatNumber(totalCount)}{' '}
        repositórios carregados
      </p>
      <div className="repository-list">
        {visibleRepositories.map((repository) => (
          <RepositoryCard key={repository.id} repository={repository} />
        ))}
      </div>
      {!visibleRepositories.length && !collection.error && (
        <EmptyState
          icon="repo"
          title={
            filter
              ? 'Nenhum repositório encontrado'
              : 'Este perfil não tem repositórios públicos'
          }
          description={
            filter
              ? 'Tente outro nome ou linguagem nos repositórios carregados.'
              : 'Quando o usuário publicar um projeto, ele aparecerá aqui.'
          }
        />
      )}
      {collection.hasMore && (
        <button
          className="secondary-button load-more"
          disabled={collection.isLoading}
          onClick={onLoadMore}
        >
          {collection.isLoading ? 'Carregando…' : 'Carregar mais repositórios'}
        </button>
      )}
    </>
  )
}
