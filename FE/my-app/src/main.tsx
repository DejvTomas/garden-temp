import { QueryClientProvider, QueryErrorResetBoundary } from '@tanstack/react-query'
import { Box, Button, CircularProgress, Stack, Typography } from '@mui/material'
import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { queryClient } from './api/queryClient.ts'
import { App } from './App.tsx'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary
            onReset={reset}
            fallbackRender={({ error, resetErrorBoundary }) => (
              <Box
                sx={{
                  minHeight: '100vh',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: 2,
                }}
              >
                <Stack spacing={1.5} alignItems="center">
                  <Typography variant="h6" color="error">
                    Failed to load data
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {error.message}
                  </Typography>
                  <Button variant="contained" onClick={resetErrorBoundary}>
                    Try again
                  </Button>
                </Stack>
              </Box>
            )}
          >
            <Suspense
              fallback={
                <Box
                  sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 2,
                  }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <CircularProgress size={24} />
                    <Typography variant="body1" color="text.secondary">
                      Loading sensor data...
                    </Typography>
                  </Stack>
                </Box>
              }
            >
              <App />
            </Suspense>
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>
    </QueryClientProvider>
  </StrictMode>,
)
