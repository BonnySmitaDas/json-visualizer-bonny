import React, { useState } from 'react'
import Visualizer from './Visualizer'

export default function App(){ 
  const [theme, setTheme] = useState('auto')

  function toggleTheme(){
    setTheme(t => {
      const next = t === 'light' ? 'dark' : t === 'dark' ? 'auto' : 'light'
      document.documentElement.setAttribute('data-theme', next)
      return next
    })
  }

  return (
    <div className="app">
      <header className="header">
        <h1>JSON Visualizer</h1>
        <div>
          <button className="btn" onClick={toggleTheme}>Toggle theme</button>
        </div>
      </header>
      <main className="main">
        <Visualizer />
      </main>
      <footer className="footer">Created by Bonny Smita Das</footer>
    </div>
  )
}
