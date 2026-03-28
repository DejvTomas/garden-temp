import { Box, Button, FormControlLabel, Stack, Switch, Typography } from '@mui/material'
import { memo } from 'react'
import gardenIcon from '../assets/garden-icon.svg'

type DashboardHeaderProps = {
  onRefresh: () => void
  isLoading: boolean
  isDarkMode: boolean
  onToggleDarkMode: () => void
}

export const DashboardHeader = memo(function DashboardHeader({
  onRefresh,
  isLoading,
  isDarkMode,
  onToggleDarkMode,
}: DashboardHeaderProps) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      justifyContent="space-between"
      alignItems={{ xs: 'flex-start', sm: 'center' }}
      spacing={2}
      sx={{ mb: { xs: 0.5, md: 1 } }}
    >
      <Stack direction="row" spacing={1.25} alignItems="center">
        <Box
          component="img"
          src={gardenIcon}
          alt="Garden dashboard icon"
          sx={{ width: 40, height: 40, borderRadius: 2, flexShrink: 0 }}
        />

        <Stack spacing={0.5}>
          <Typography variant="h4" component="h1" sx={{ fontSize: { xs: 28, md: 34 } }}>
            Garden Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            New record every 30 minutes, with latest value and history by range.
          </Typography>
        </Stack>
      </Stack>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        alignItems={{ xs: 'stretch', sm: 'center' }}
        sx={{ width: { xs: '100%', sm: 'auto' } }}
      >
        <FormControlLabel
          control={<Switch checked={isDarkMode} onChange={onToggleDarkMode} />}
          label="Dark mode"
          sx={{ ml: 0, mr: 0 }}
        />

        <Button
          variant="outlined"
          onClick={onRefresh}
          disabled={isLoading}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          {isLoading ? 'Refreshing...' : 'Refresh data'}
        </Button>
      </Stack>
    </Stack>
  )
})
