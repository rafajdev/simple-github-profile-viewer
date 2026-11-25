import { useState } from 'react'
import type {
  Profile,
  ProfileTab,
  RepositoryCollection,
  RepositorySort,
} from '../../types/github'
import { FeaturedRepository } from '../repositories/FeaturedRepository'
import { RepositoryActivity } from '../repositories/RepositoryActivity'
import { RepositoryList } from '../repositories/RepositoryList'
import { Icon } from '../ui/Icon'
import { ProfileOverview } from './ProfileOverview'
import { ProfileTabs } from './ProfileTabs'

interface ProfileCardProps {
  profile: Profile
  repositories: RepositoryCollection
  onLoadMore: () => void
  onRetryRepositories: () => void
}

export function ProfileCard({
  profile,
  repositories,
  onLoadMore,
  onRetryRepositories,
}: ProfileCardProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('featured')
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState<RepositorySort>('updated')
  const isInitialLoading =
    repositories.isLoading && repositories.items.length === 0
  const hasError = Boolean(repositories.error)

  function renderTabContent() {
    if (isInitialLoading)
      return (
        <div className="repository-loading">
          <Icon name="refresh" className="spin" />
          Carregando repositórios…
        </div>
      )
    switch (activeTab) {
      case 'featured':
        return (
          <FeaturedRepository
            profile={profile}
            repositories={repositories.items}
            hasError={hasError}
          />
        )
      case 'repositories':
        return (
          <RepositoryList
            collection={repositories}
            totalCount={profile.public_repos}
            filter={filter}
            sort={sort}
            onFilterChange={setFilter}
            onSortChange={setSort}
            onLoadMore={onLoadMore}
          />
        )
      case 'activity':
        return (
          <RepositoryActivity
            repositories={repositories.items}
            hasError={hasError}
          />
        )
    }
  }

  return (
    <section
      className="profile-surface surface"
      aria-label={'Perfil de ' + profile.login}
    >
      <ProfileOverview profile={profile} />
      <ProfileTabs
        activeTab={activeTab}
        repositoryCount={profile.public_repos}
        onTabChange={setActiveTab}
      />
      <div
        id="profile-panel"
        role="tabpanel"
        aria-labelledby={'tab-' + activeTab}
        tabIndex={0}
        className="tab-panel"
      >
        {renderTabContent()}
        {repositories.error && (
          <div className="repository-error" role="alert">
            <p>
              <Icon name="alert" />
              {repositories.error}
            </p>
            <button
              className="secondary-button"
              disabled={repositories.isLoading}
              onClick={onRetryRepositories}
            >
              <Icon name="refresh" />
              Tentar novamente
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
