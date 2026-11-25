import { useState } from 'react'
import { ProfileCard } from '../components/profile/ProfileCard'
import { ProfileSearch } from '../components/search/ProfileSearch'
import {
  ProfileErrorState,
  ProfileLoadingState,
  WelcomeState,
} from '../components/search/SearchStates'
import { useGitHubProfile } from '../hooks/useGitHubProfile'

interface HomePageProps {
  autoFocusSearch: boolean
}

export function HomePage({ autoFocusSearch }: HomePageProps) {
  const [username, setUsername] = useState('')
  const {
    status,
    profile,
    error,
    repositories,
    search,
    retrySearch,
    loadMoreRepositories,
    retryRepositories,
  } = useGitHubProfile()

  function handleSearch(login: string) {
    setUsername(login)
    void search(login)
  }

  function handleRetry() {
    setUsername(retrySearch())
  }

  function getAnnouncement() {
    if (status === 'loading') return 'Buscando perfil…'
    if (status === 'success' && profile)
      return 'Perfil de ' + (profile.name || profile.login) + ' carregado.'
    if (status === 'error' && error) return error.title
    return ''
  }

  return (
    <>
      <ProfileSearch
        username={username}
        status={status}
        autoFocus={autoFocusSearch}
        onUsernameChange={setUsername}
        onSearch={handleSearch}
      />
      <div aria-live="polite" className="sr-only">
        {getAnnouncement()}
      </div>
      {status === 'idle' && <WelcomeState />}
      {status === 'loading' && <ProfileLoadingState />}
      {status === 'error' && error && (
        <ProfileErrorState error={error} onRetry={handleRetry} />
      )}
      {status === 'success' && profile && (
        <ProfileCard
          profile={profile}
          repositories={repositories}
          onLoadMore={loadMoreRepositories}
          onRetryRepositories={retryRepositories}
        />
      )}
    </>
  )
}
