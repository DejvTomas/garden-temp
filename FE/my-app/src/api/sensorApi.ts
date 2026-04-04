import type { QueryFunctionContext } from '@tanstack/react-query'
import type { PlaceData, TemperatureReading } from '../data'

export const sensorDataQueryKey = ['sensor-data'] as const

type ApiTemperatureRow = {
  id: string
  temperature: string
  date: string
  placementId?: string | null
}

const defaultSensorName = 'Garden Sensor'

const sensorApiBaseUrl = import.meta.env.VITE_SENSOR_API_URL?.trim()
const apiUrl = sensorApiBaseUrl
  ? `${sensorApiBaseUrl.replace(/\/$/, '')}/items.php`
  : '/api/items.php'

const parseApiDate = (value: string) => {
  const normalized = value.replace(' ', 'T')
  const parsed = new Date(normalized)

  if (Number.isNaN(parsed.getTime())) {
    return new Date().toISOString()
  }

  return parsed.toISOString()
}

const mapRowsToPlaces = (rows: ApiTemperatureRow[]): PlaceData[] => {
  const readingsBySensor = new Map<string, TemperatureReading[]>()

  rows.forEach((row) => {
    const sensorKey = row.placementId ?? defaultSensorName
    const temperature = Number(row.temperature)

    if (Number.isNaN(temperature)) {
      return
    }

    const timestamp = parseApiDate(row.date)
    const reading: TemperatureReading = {
      scheduledTimestamp: timestamp,
      timestamp,
      temperature,
      delayMinutes: 0,
    }

    const currentReadings = readingsBySensor.get(sensorKey)

    if (!currentReadings) {
      readingsBySensor.set(sensorKey, [reading])
      return
    }

    currentReadings.push(reading)
  })

  return Array.from(readingsBySensor.entries()).map(([sensorKey, readings]) => ({
    name:
      sensorKey === defaultSensorName
        ? defaultSensorName
        : `Sensor ${sensorKey}`,
    readings: readings.sort(
      (a, b) =>
        new Date(a.scheduledTimestamp).getTime() -
        new Date(b.scheduledTimestamp).getTime(),
    ),
  }))
}

export async function fetchSensorData({
  signal,
}: QueryFunctionContext<typeof sensorDataQueryKey>): Promise<PlaceData[]> {
  const response = await fetch(apiUrl, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Unable to load sensor data: ${response.status}`)
  }

  const rows = (await response.json()) as ApiTemperatureRow[]

  if (!Array.isArray(rows)) {
    throw new Error('Unexpected API response format for sensor data')
  }

  return mapRowsToPlaces(rows)
}
