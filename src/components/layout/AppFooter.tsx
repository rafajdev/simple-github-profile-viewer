import { Icon } from '../ui/Icon'

export function AppFooter() {
  return (
    <footer className="site-footer">
      <span>Simple Github Profile Viewer</span>
      <a
        href="https://docs.github.com/pt/rest"
        target="_blank"
        rel="noreferrer"
      >
        <Icon name="github" />
        Dados do GitHub
        <Icon name="arrow" />
      </a>
    </footer>
  )
}
