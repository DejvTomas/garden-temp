export type TemperatureReading = {
  scheduledTimestamp: string
  timestamp: string
  temperature: number
  delayMinutes: number
}

export type PlaceData = {
  name: string
  readings: TemperatureReading[]
}

export type ChartReading = {
  timestamp: string
  temperature: number
}

export type RangeKey = 'today' | '2d' | 'week' | 'month' | 'ytd'
export type GranularityKey = '30m' | '1h' | '6h'

export type PlaceProfile = {
  name: string
  base: number
  dayAmplitude: number
  seasonAmplitude: number
  trendPerDay: number
  staleHours?: number
}

export const rangeOptions: { key: RangeKey; label: string }[] = [
  { key: 'today', label: 'Today' },
  { key: '2d', label: '2 Days' },
  { key: 'week', label: 'Week' },
  { key: 'month', label: 'Month' },
  { key: 'ytd', label: 'YTD' },
]

export const granularityOptions: { key: GranularityKey; label: string }[] = [
  { key: '30m', label: '30m' },
  { key: '1h', label: '1h' },
  { key: '6h', label: '6h' },
]

export const offlineThresholdMinutes = 60

const halfHourMs = 30 * 60 * 1000

const granularityMsMap: Record<GranularityKey, number> = {
  '30m': 30 * 60 * 1000,
  '1h': 60 * 60 * 1000,
  '6h': 6 * 60 * 60 * 1000,
}

const placeProfiles: PlaceProfile[] = [
  {
    name: 'Greenhouse',
    base: 20.5,
    dayAmplitude: 2.7,
    seasonAmplitude: 1.8,
    trendPerDay: 0.004,
  },
  {
    name: 'Outdoor Bed',
    base: 12.3,
    dayAmplitude: 4.1,
    seasonAmplitude: 3.5,
    trendPerDay: 0.006,
    staleHours: 4,
  },
]

const roundToHalfHour = (value: Date) => {
  const rounded = Math.floor(value.getTime() / halfHourMs) * halfHourMs
  return new Date(rounded)
}

const generateReadings = (profile: PlaceProfile, from: Date, to: Date) => {
  const readings: TemperatureReading[] = []
  const start = roundToHalfHour(from)
  const end = roundToHalfHour(to)
  let index = 0

  for (let time = start.getTime(); time <= end.getTime(); time += halfHourMs) {
    const pointDate = new Date(time)
    const minutesInDay = pointDate.getHours() * 60 + pointDate.getMinutes()
    const dayRatio = minutesInDay / (24 * 60)
    const dayWave = Math.sin(dayRatio * Math.PI * 2 - Math.PI / 2)

    const dayOfYear =
      Math.floor(
        (time - new Date(pointDate.getFullYear(), 0, 1).getTime()) /
          (24 * 60 * 60 * 1000),
      ) + 1
    const seasonWave = Math.sin((dayOfYear / 365) * Math.PI * 2 - Math.PI / 2)

    const trend = dayOfYear * profile.trendPerDay
    const microNoise = Math.sin(index * 0.93 + profile.base) * 0.35
    const normalDelay =
      1 + Math.floor(((Math.sin(index * 1.37 + profile.base) + 1) / 2) * 9)
    const sleepDelay =
      Math.sin(index * 0.17 + profile.dayAmplitude) > 0.97
        ? 8 + Math.floor(((Math.cos(index * 0.41 + profile.base) + 1) / 2) * 12)
        : 0
    const delayMinutes = normalDelay + sleepDelay
    const receivedAt = new Date(pointDate.getTime() + delayMinutes * 60 * 1000)
    const temperature =
      profile.base +
      dayWave * profile.dayAmplitude +
      seasonWave * profile.seasonAmplitude +
      trend +
      microNoise

    readings.push({
      scheduledTimestamp: pointDate.toISOString(),
      timestamp: receivedAt.toISOString(),
      temperature: Number(temperature.toFixed(1)),
      delayMinutes,
    })

    index += 1
  }

  return readings
}

export const createPlaces = () => {
  const now = new Date()
  const startOfYear = new Date(now.getFullYear(), 0, 1)

  return placeProfiles.map((profile) => ({
    name: profile.name,
    readings: generateReadings(
      profile,
      startOfYear,
      new Date(
        now.getTime() - halfHourMs - (profile.staleHours ?? 0) * 60 * 60 * 1000,
      ),
    ),
  }))
}

const getRangeStart = (range: RangeKey, now: Date) => {
  switch (range) {
    case 'today':
      return new Date(now.getFullYear(), now.getMonth(), now.getDate())
    case '2d':
      return new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000)
    case 'week':
      return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    case 'month':
      return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    case 'ytd':
      return new Date(now.getFullYear(), 0, 1)
    default:
      return new Date(now.getFullYear(), 0, 1)
  }
}

export const filterReadingsByRange = (
  readings: TemperatureReading[],
  range: RangeKey,
) => {
  const now = new Date()
  const rangeStart = getRangeStart(range, now).getTime()

  return readings.filter(
    (reading) => new Date(reading.scheduledTimestamp).getTime() >= rangeStart,
  )
}

export const aggregateReadingsByGranularity = (
  readings: TemperatureReading[],
  granularity: GranularityKey,
) => {
  if (granularity === '30m') {
    return readings.map((reading) => ({
      timestamp: reading.scheduledTimestamp,
      temperature: reading.temperature,
    }))
  }

  const bucketMs = granularityMsMap[granularity]
  const buckets = new Map<number, { sum: number; count: number }>()

  readings.forEach((reading) => {
    const time = new Date(reading.scheduledTimestamp).getTime()
    const bucketStart = Math.floor(time / bucketMs) * bucketMs
    const current = buckets.get(bucketStart)

    if (!current) {
      buckets.set(bucketStart, { sum: reading.temperature, count: 1 })
      return
    }

    buckets.set(bucketStart, {
      sum: current.sum + reading.temperature,
      count: current.count + 1,
    })
  })

  return Array.from(buckets.entries())
    .sort(([a], [b]) => a - b)
    .map(([bucketStart, value]) => ({
      timestamp: new Date(bucketStart).toISOString(),
      temperature: Number((value.sum / value.count).toFixed(1)),
    }))
}

export const getMinMax = (readings: TemperatureReading[]) => {
  if (!readings.length) {
    return { min: null, max: null }
  }

  const min = readings.reduce((currentMin, reading) =>
    reading.temperature < currentMin.temperature ? reading : currentMin,
  )
  const max = readings.reduce((currentMax, reading) =>
    reading.temperature > currentMax.temperature ? reading : currentMax,
  )

  return {
    min,
    max,
  }
}
