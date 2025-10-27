import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { router } from './routes/indes.tsx'
import { ThemeProvider } from './components/providers/theme.provider.tsx'
import { Provider as ReduxProvider } from 'react-redux'
import { store } from './Redux/store.ts'
import { Toaster } from 'sonner'
// import { Toaster } from './components/ui/sonner.tsx'

createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
    <ReduxProvider store={store}>
      <StrictMode>
        <RouterProvider router={router} />
        <Toaster richColors/>
      </StrictMode>
    </ReduxProvider>
  </ThemeProvider>
)
