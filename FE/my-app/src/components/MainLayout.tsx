import { Box, Container, Paper, Stack } from '@mui/material'
import { alpha } from '@mui/material/styles'
import type { ReactNode } from 'react'

type MainLayoutProps = {
  header: ReactNode
  controls: ReactNode
  children: ReactNode
}

export function MainLayout({ header, controls, children }: MainLayoutProps) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 1.5, md: 4 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 1.25, sm: 2, md: 3 } }}>
        <Stack spacing={{ xs: 1.5, md: 2.5 }}>
          <Paper
            elevation={0}
            sx={(theme) => ({
              p: { xs: 1.5, md: 3 },
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
              backgroundImage: `linear-gradient(135deg, ${alpha(
                theme.palette.primary.light,
                0.16,
              )}, ${alpha(theme.palette.background.paper, 0.92)})`,
            })}
          >
            {header}
          </Paper>

          <Paper
            elevation={0}
            sx={(theme) => ({
              p: { xs: 1.25, md: 2 },
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
              bgcolor: 'background.paper',
            })}
          >
            {controls}
          </Paper>

          <Paper
            elevation={0}
            sx={(theme) => ({
              p: { xs: 1, md: 2.5 },
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
              bgcolor: 'background.paper',
            })}
          >
            {children}
          </Paper>
        </Stack>
      </Container>
    </Box>
  )
}
