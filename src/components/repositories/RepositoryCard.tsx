import type { Repository } from '../../types/github'
import { languageColors } from '../../constants/languages'
import {
  formatCompactNumber,
  formatDate,
  formatNumber,
} from '../../utils/format'
import { Icon } from '../ui/Icon'

export function RepositoryCard({ repository }: { repository: Repository }) {
  return (
    <article className="repository">
      <div className="repository-title">
        <Icon name="repo" />
        <h3>
          <a href={repository.html_url} target="_blank" rel="noreferrer">
            {repository.name}
          </a>
        </h3>
        <span className="badge">
          {repository.archived
            ? 'Arquivado'
            : repository.fork
              ? 'Fork'
              : 'Público'}
        </span>
        <a
          className="repository-open"
          href={repository.html_url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Abrir ${repository.name} no GitHub`}
        >
          <Icon name="arrow" />
        </a>
      </div>
      <p>{repository.description || 'Sem descrição.'}</p>
      <div className="repository-meta">
        {repository.language && (
          <span>
            <i
              className="language-dot"
              style={{
                background:
                  languageColors[repository.language] || 'var(--muted)',
              }}
            />
            {repository.language}
          </span>
        )}
        <span title={`${formatNumber(repository.stargazers_count)} estrelas`}>
          <Icon name="star" />
          {formatCompactNumber(repository.stargazers_count)}
        </span>
        <span title={`${formatNumber(repository.forks_count)} forks`}>
          <Icon name="fork" />
          {formatCompactNumber(repository.forks_count)}
        </span>
        <span className="updated">
          Atualizado em {formatDate(repository.updated_at)}
        </span>
      </div>
    </article>
  )
}
