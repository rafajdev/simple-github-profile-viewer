import { useEffect, useRef } from 'react'
import type { FormEvent } from 'react'
import type { SearchStatus } from '../../types/github'
import { isValidUsername, normalizeUsername } from '../../utils/username'
import { Icon } from '../ui/Icon'

const exampleUsernames = ['torvalds', 'gaearon', 'octocat']

interface ProfileSearchProps {
  username: string
  status: SearchStatus
  autoFocus: boolean
  onUsernameChange: (username: string) => void
  onSearch: (username: string) => void
}

export function ProfileSearch({
  username,
  status,
  autoFocus,
  onUsernameChange,
  onSearch,
}: ProfileSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const isLoading = status === 'loading'

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus()
  }, [autoFocus])

  function search(value: string) {
    const login = normalizeUsername(value)
    if (!isValidUsername(login)) {
      inputRef.current?.setCustomValidity(
        'Digite um nome de usuário do GitHub, como octocat.',
      )
      inputRef.current?.reportValidity()
      return
    }
    inputRef.current?.setCustomValidity('')
    onSearch(login)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    search(username)
  }

  function clearSearch() {
    onUsernameChange('')
    inputRef.current?.setCustomValidity('')
    inputRef.current?.focus()
  }

  return (
    <section
      className={'search-section ' + (status === 'idle' ? 'is-idle' : '')}
      aria-labelledby="page-title"
    >
      <h1 id="page-title">Busque um perfil do GitHub</h1>
      <p>Veja informações do perfil, repositórios e projetos em destaque.</p>
      <form className="search-form" onSubmit={handleSubmit} role="search">
        <Icon name="github" />
        <label className="sr-only" htmlFor="username">
          Nome de usuário do GitHub
        </label>
        <input
          ref={inputRef}
          id="username"
          name="username"
          value={username}
          onChange={(event) => {
            onUsernameChange(event.target.value)
            event.target.setCustomValidity('')
          }}
          placeholder="Nome de usuário, por exemplo: octocat"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={40}
          required
        />
        {username && (
          <button
            type="button"
            className="icon-button clear-button"
            aria-label="Limpar busca"
            onClick={clearSearch}
          >
            <Icon name="close" />
          </button>
        )}
        <button
          className="search-button"
          type="submit"
          disabled={isLoading}
          aria-label="Buscar perfil"
        >
          <Icon
            name={isLoading ? 'refresh' : 'search'}
            className={isLoading ? 'spin' : ''}
          />
          <span>Buscar</span>
        </button>
      </form>
      <div className="examples">
        <span>Por exemplo:</span>
        {exampleUsernames.map((login) => (
          <button key={login} onClick={() => search(login)}>
            {login}
            <Icon name="arrow" />
          </button>
        ))}
      </div>
    </section>
  )
}
