import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import Splash from './Splash'
import './index.css'

const SESSION_KEY = 'sshzm_visited'

function Root() {
  // Skip splash if already visited this session (refresh, tab restore, etc.)
  const [splashDone, setSplashDone] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === '1'
  )

  function handleSplashDone() {
    sessionStorage.setItem(SESSION_KEY, '1')
    setSplashDone(true)
  }

  function handleBackToSplash() {
    sessionStorage.removeItem(SESSION_KEY)
    window.scrollTo(0, 0)
    setSplashDone(false)
  }

  return (
    <>
      <App onBackToSplash={handleBackToSplash} />
      {!splashDone && <Splash onDone={handleSplashDone} />}
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)
