import { Box, Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import { memo } from 'react'
import {
  granularityOptions,
  rangeOptions,
  type GranularityKey,
  type RangeKey,
} from '../data'

type DashboardControlsProps = {
  selectedRange: RangeKey
  selectedGranularity: GranularityKey
  onRangeChange: (range: RangeKey) => void
  onGranularityChange: (granularity: GranularityKey) => void
}

export const DashboardControls = memo(function DashboardControls({
  selectedRange,
  selectedGranularity,
  onRangeChange,
  onGranularityChange,
}: DashboardControlsProps) {
  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
      <Box sx={{ width: { xs: '100%', md: 'auto' } }}>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5 }}>
          Range
        </Typography>
        <ToggleButtonGroup
          value={selectedRange}
          exclusive
          onChange={(_, nextRange: RangeKey | null) => {
            if (nextRange) {
              onRangeChange(nextRange)
            }
          }}
          size="small"
          color="primary"
          sx={{
            width: { xs: '100%', md: 'auto' },
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(3, minmax(0, 1fr))', md: 'repeat(5, auto)' },
            '& .MuiToggleButton-root': {
              minHeight: 36,
              px: { xs: 1, md: 1.5 },
            },
          }}
        >
          {rangeOptions.map((option) => (
            <ToggleButton key={option.key} value={option.key}>
              {option.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      <Box sx={{ width: { xs: '100%', md: 'auto' } }}>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5 }}>
          Granularity
        </Typography>
        <ToggleButtonGroup
          value={selectedGranularity}
          exclusive
          onChange={(_, nextGranularity: GranularityKey | null) => {
            if (nextGranularity) {
              onGranularityChange(nextGranularity)
            }
          }}
          size="small"
          color="primary"
          sx={{
            width: { xs: '100%', md: 'auto' },
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(3, minmax(0, 1fr))', md: 'repeat(3, auto)' },
            '& .MuiToggleButton-root': {
              minHeight: 36,
            },
          }}
        >
          {granularityOptions.map((option) => (
            <ToggleButton key={option.key} value={option.key}>
              {option.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>
    </Stack>
  )
})
