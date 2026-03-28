import { Box, Card, CardContent, Chip, Grid, Stack, Typography } from '@mui/material'
import { LineChart } from '@mui/x-charts/LineChart'
import { memo, useMemo } from 'react'
import {
  type ChartReading,
  getMinMax,
  offlineThresholdMinutes,
  type TemperatureReading,
} from '../data'

type SensorCardProps = {
  name: string
  readings: TemperatureReading[]
  chartReadings: ChartReading[]
}

const chartDateFormatter = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

const infoDateFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'short',
  timeStyle: 'short',
})

export const SensorCard = memo(function SensorCard({
  name,
  readings,
  chartReadings,
}: SensorCardProps) {
  const { min, max, lastReading, lastReadingAgeMinutes, isSensorOffline } = useMemo(() => {
    const last = readings[readings.length - 1]
    const ageMinutes = last
      ? Math.floor((Date.now() - new Date(last.timestamp).getTime()) / (60 * 1000))
      : null

    return {
      ...getMinMax(readings),
      lastReading: last,
      lastReadingAgeMinutes: ageMinutes,
      isSensorOffline:
        ageMinutes !== null && ageMinutes > offlineThresholdMinutes,
    }
  }, [readings])

  const chartXAxisData = useMemo(
    () => chartReadings.map((reading) => new Date(reading.timestamp)),
    [chartReadings],
  )

  const chartSeriesData = useMemo(
    () => chartReadings.map((reading) => reading.temperature),
    [chartReadings],
  )

  return (
    <Grid size={{ xs: 12 }}>
      <Card>
        <CardContent sx={{ p: { xs: 1.5, md: 2 } }}>
          <Stack spacing={2}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'stretch', sm: 'flex-start' }}
              spacing={2}
            >
              <Typography variant="h6" component="h2">
                {name}
              </Typography>

              <Stack alignItems={{ xs: 'flex-start', sm: 'flex-end' }} spacing={1}>
                <Chip
                  label={isSensorOffline ? 'Offline warning' : 'Online'}
                  color={isSensorOffline ? 'error' : 'success'}
                  size="small"
                />
                <Typography variant="caption" color="text.secondary">
                  Last value
                </Typography>
                <Typography variant="h5">
                  {lastReading?.temperature.toFixed(1) ?? '--'} °C
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ wordBreak: 'break-word' }}
                >
                  {lastReading
                    ? `received ${infoDateFormatter.format(new Date(lastReading.timestamp))} · ${lastReadingAgeMinutes} min ago`
                    : 'No records'}
                </Typography>
              </Stack>
            </Stack>

            <Box sx={{ height: { xs: 240, sm: 300 }, mx: { xs: -0.5, sm: 0 } }}>
              <LineChart
                height={260}
                margin={{ left: 30, right: 8, top: 10, bottom: 20 }}
                xAxis={[
                  {
                    data: chartXAxisData,
                    scaleType: 'time',
                    label: 'Date',
                    valueFormatter: (value: Date) => chartDateFormatter.format(value),
                  },
                ]}
                yAxis={[{ width: 32 }]}
                series={[
                  {
                    data: chartSeriesData,
                    label: 'Temperature',
                    showMark: false,
                    curve: 'linear',
                  },
                ]}
              />
            </Box>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 1.5, sm: 4 }}
              useFlexGap
            >
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Min
                </Typography>
                <Typography variant="h6">
                  {min ? `${min.temperature.toFixed(1)} °C` : '--'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {min ? infoDateFormatter.format(new Date(min.timestamp)) : 'No records'}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Max
                </Typography>
                <Typography variant="h6">
                  {max ? `${max.temperature.toFixed(1)} °C` : '--'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {max ? infoDateFormatter.format(new Date(max.timestamp)) : 'No records'}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Sensor status
                </Typography>
                <Typography variant="h6">
                  {isSensorOffline ? 'Offline warning' : 'Online'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {lastReadingAgeMinutes !== null
                    ? `Latest reading age: ${lastReadingAgeMinutes} min`
                    : 'No records'}
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Grid>
  )
})
