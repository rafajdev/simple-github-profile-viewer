import type { SearchError } from '../../types/github'
import { Icon } from '../ui/Icon'
import { Logo } from '../ui/Logo'

export function WelcomeState() {
  return (
    <section className="welcome" aria-label="Comece uma busca">
      <div className="welcome-mark">
        <Logo />
      </div>
      <h2>Qual perfil você quer conhecer?</h2>
      <p>Digite um nome de usuário ou escolha um dos exemplos acima.</p>
      <div className="welcome-details">
        <span>
          <Icon name="user" />
          Informações do perfil
        </span>
        <span>
          <Icon name="repo" />
          Repositórios públicos
        </span>
        <span>
          <Icon name="star" />
          Projetos em destaque
        </span>
      </div>
    </section>
  )
}

export function ProfileLoadingState() {
  return (
    <section
      className="surface loading-state"
      aria-label="Carregando perfil"
      aria-busy="true"
    >
      <div className="skeleton-profile">
        <div className="skeleton skeleton-avatar" />
        <div className="skeleton-copy">
          <div className="skeleton" />
          <div className="skeleton" />
          <div className="skeleton" />
        </div>
      </div>
      <div className="skeleton skeleton-stats" />
      <div className="skeleton skeleton-repository" />
      <p>
        <Icon name="refresh" className="spin" />
        Buscando perfil…
      </p>
    </section>
  )
}

interface ProfileErrorStateProps {
  error: SearchError
  onRetry: () => void
}

export function ProfileErrorState({ error, onRetry }: ProfileErrorStateProps) {
  return (
    <section className="surface error-state">
      <div className="state-icon">
        <Icon name={error.notFound ? 'search' : 'alert'} />
      </div>
      <h2>{error.title}</h2>
      <p>{error.message}</p>
      <button className="secondary-button" onClick={onRetry}>
        <Icon name="refresh" />
        Tentar novamente
      </button>
    </section>
  )
}
