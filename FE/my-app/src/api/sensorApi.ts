import type { QueryFunctionContext } from '@tanstack/react-query'
import { createPlaces, type PlaceData } from '../data'

export const sensorDataQueryKey = ['sensor-data'] as const

const sleepWithAbort = (durationMs: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    let timeoutId = 0

    const cleanup = () => {
      if (signal) {
        signal.removeEventListener('abort', abortHandler)
      }
      clearTimeout(timeoutId)
    }

    const abortHandler = () => {
      cleanup()
      reject(new DOMException('Request aborted', 'AbortError'))
    }

    timeoutId = window.setTimeout(() => {
      cleanup()
      resolve()
    }, durationMs)

    if (!signal) {
      return
    }

    signal.addEventListener('abort', abortHandler, { once: true })
  })

export async function fetchSensorData({
  signal,
}: QueryFunctionContext<typeof sensorDataQueryKey>): Promise<PlaceData[]> {
  await sleepWithAbort(250, signal)

  return createPlaces()
}
