/*
 * src/main.jsx
 * Application bootstrap. Mounts `App` into the DOM root using React 18 `createRoot`.
 * Keep this file minimal — side-effects and global config should live elsewhere.
 */
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
