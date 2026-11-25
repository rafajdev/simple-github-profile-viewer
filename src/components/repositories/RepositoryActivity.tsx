import type { Repository } from '../../types/github'
import { formatDate } from '../../utils/format'
import { sortRepositories } from '../../utils/repositories'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'

const recentRepositoryLimit = 8

interface RepositoryActivityProps {
  repositories: Repository[]
  hasError: boolean
}

export function RepositoryActivity({
  repositories,
  hasError,
}: RepositoryActivityProps) {
  const recentRepositories = sortRepositories(repositories, 'updated').slice(
    0,
    recentRepositoryLimit,
  )

  return (
    <>
      <div className="section-heading">
        <h3>Repositórios atualizados</h3>
        <span>Entre os repositórios carregados</span>
      </div>
      {recentRepositories.length > 0 ? (
        <ol className="activity-list">
          {recentRepositories.map((repository) => (
            <li key={repository.id}>
              <div className="activity-mark">
                <Icon name="repo" />
              </div>
              <div>
                <a href={repository.html_url} target="_blank" rel="noreferrer">
                  {repository.name}
                  <Icon name="arrow" />
                </a>
                <p>Última atualização</p>
              </div>
              <time dateTime={repository.updated_at}>
                {formatDate(repository.updated_at)}
              </time>
            </li>
          ))}
        </ol>
      ) : (
        !hasError && (
          <EmptyState
            icon="activity"
            title="Sem atualizações para mostrar"
            description="As datas de atualização dos repositórios públicos aparecerão aqui."
          />
        )
      )}
    </>
  )
}
