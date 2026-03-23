import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { UserActivityProvider } from "./context/UserActivityContext";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserActivityProvider>
    <BrowserRouter>

    <App />
    </BrowserRouter>
    </UserActivityProvider>
  </StrictMode>
)
