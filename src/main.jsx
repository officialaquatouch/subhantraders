import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: '#0f172a',
          color: '#FFDF00',
          border: '1px solid rgba(255,223,0,0.3)',
          fontFamily: '"DM Sans", sans-serif',
          fontWeight: '600',
        },
      }}
    />
  </React.StrictMode>
)