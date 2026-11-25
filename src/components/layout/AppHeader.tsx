import { Icon } from '../ui/Icon'
import { Logo } from '../ui/Logo'

interface AppHeaderProps {
  theme: 'light' | 'dark'
  onHome: () => void
  onToggleTheme: () => void
}

export function AppHeader({ theme, onHome, onToggleTheme }: AppHeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="brand"
          onClick={onHome}
          aria-label="Simple Github Profile Viewer — início"
        >
          <Logo />
          <span className="brand-name">
            Simple Github<span>Profile Viewer</span>
          </span>
        </button>
        <button
          className="icon-button"
          onClick={onToggleTheme}
          aria-label={'Ativar tema ' + (theme === 'light' ? 'escuro' : 'claro')}
        >
          <Icon name={theme === 'light' ? 'moon' : 'sun'} />
        </button>
      </div>
    </header>
  )
}
