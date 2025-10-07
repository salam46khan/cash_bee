import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { router } from './routes/indes.tsx'
import { ThemeProvider } from './components/providers/theme.provider.tsx'

createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <StrictMode>
        <RouterProvider router={router} />
      </StrictMode>
  </ThemeProvider>
)
