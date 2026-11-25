import type { Profile, Repository } from '../../types/github'
import { getFeaturedRepository } from '../../utils/repositories'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { RepositoryCard } from './RepositoryCard'

interface FeaturedRepositoryProps {
  profile: Profile
  repositories: Repository[]
  hasError: boolean
}

export function FeaturedRepository({
  profile,
  repositories,
  hasError,
}: FeaturedRepositoryProps) {
  const featured = getFeaturedRepository(repositories)
  if (!featured) {
    if (hasError) return null
    return (
      <EmptyState
        icon="repo"
        title="Este perfil não tem repositórios públicos"
        description="Quando o usuário publicar um projeto, ele aparecerá aqui."
      />
    )
  }

  return (
    <>
      <div className="section-heading">
        <h3>Projeto em destaque</h3>
        <span>
          <Icon name="star" />
          Mais estrelas entre os carregados
        </span>
      </div>
      <RepositoryCard repository={featured} />
      <a
        className="text-link"
        href={profile.html_url + '?tab=repositories'}
        target="_blank"
        rel="noreferrer"
      >
        Ver todos no GitHub
        <Icon name="arrow" />
      </a>
    </>
  )
}
