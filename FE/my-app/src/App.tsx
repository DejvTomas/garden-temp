import { useSuspenseQuery } from '@tanstack/react-query'
import { CssBaseline, Grid } from '@mui/material'
import { ThemeProvider, createTheme, type PaletteMode } from '@mui/material/styles'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchSensorData, sensorDataQueryKey } from './api/sensorApi'
import { DashboardControls } from './components/DashboardControls'
import { DashboardHeader } from './components/DashboardHeader'
import { MainLayout } from './components/MainLayout'
import { SensorCard } from './components/SensorCard'
import {
  aggregateReadingsByGranularity,
  filterReadingsByRange,
  type GranularityKey,
  type RangeKey,
} from './data'

export function App() {
  const [mode, setMode] = useState<PaletteMode>(() => {
    const savedMode = localStorage.getItem('app-theme-mode')
    return savedMode === 'dark' ? 'dark' : 'light'
  })
  const [selectedRange, setSelectedRange] = useState<RangeKey>('today')
  const [selectedGranularity, setSelectedGranularity] =
    useState<GranularityKey>('30m')

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
        },
        shape: {
          borderRadius: 12,
        },
      }),
    [mode],
  )

  const sensorDataQuery = useSuspenseQuery({
    queryKey: sensorDataQueryKey,
    queryFn: fetchSensorData,
  })

  const places = sensorDataQuery.data
  const isRefreshing = sensorDataQuery.isFetching

  const refreshData = useCallback(() => {
    void sensorDataQuery.refetch()
  }, [sensorDataQuery])

  const toggleDarkMode = useCallback(() => {
    setMode((currentMode) => (currentMode === 'dark' ? 'light' : 'dark'))
  }, [])

  useEffect(() => {
    localStorage.setItem('app-theme-mode', mode)
  }, [mode])

  const placesForRange = useMemo(
    () =>
      places.map((place) => {
        const filteredReadings = filterReadingsByRange(place.readings, selectedRange)

        return {
          name: place.name,
          readings: filteredReadings,
          chartReadings: aggregateReadingsByGranularity(
            filteredReadings,
            selectedGranularity,
          ),
        }
      }),
    [places, selectedRange, selectedGranularity],
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <MainLayout
        header={
          <DashboardHeader
            onRefresh={refreshData}
            isLoading={isRefreshing}
            isDarkMode={mode === 'dark'}
            onToggleDarkMode={toggleDarkMode}
          />
        }
        controls={
          <DashboardControls
            selectedRange={selectedRange}
            selectedGranularity={selectedGranularity}
            onRangeChange={setSelectedRange}
            onGranularityChange={setSelectedGranularity}
          />
        }
      >
        <Grid container spacing={3}>
          {placesForRange.map((place) => (
            <SensorCard
              key={place.name}
              name={place.name}
              readings={place.readings}
              chartReadings={place.chartReadings}
            />
          ))}
        </Grid>
      </MainLayout>
    </ThemeProvider>
  )
}
