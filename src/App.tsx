import { useState } from 'react'
import { AppFooter } from './components/layout/AppFooter'
import { AppHeader } from './components/layout/AppHeader'
import { useTheme } from './hooks/useTheme'
import { HomePage } from './pages/HomePage'

function App() {
  const [homeVersion, setHomeVersion] = useState(0)
  const { theme, toggleTheme } = useTheme()

  function navigateHome() {
    setHomeVersion((version) => version + 1)
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>
      <AppHeader
        theme={theme}
        onHome={navigateHome}
        onToggleTheme={toggleTheme}
      />
      <main id="main" className="main-content">
        <HomePage key={homeVersion} autoFocusSearch={homeVersion > 0} />
      </main>
      <AppFooter />
    </div>
  )
}

export default App
