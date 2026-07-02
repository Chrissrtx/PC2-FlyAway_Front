import { useCallback, useEffect, useState } from 'react'
import { getBooking, getFlight } from '../api/flights'
import type { Booking } from '../types'
import { getBookingIds } from '../utils/storage'
import { getErrorMessage } from '../utils/errors'

export interface BookingSummary extends Booking {
  airlineName: string
}

export function useBookings() {
  const [bookings, setBookings] = useState<BookingSummary[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadBookings = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    const ids = getBookingIds()
    if (ids.length === 0) {
      setBookings([])
      setIsLoading(false)
      return
    }

    try {
      const results = await Promise.all(
        ids.map(async (id) => {
          const booking = await getBooking(id)
          const flight = await getFlight(booking.flightId)
          return { ...booking, airlineName: flight.airlineName }
        }),
      )
      setBookings(results)
    } catch (err) {
      setError(getErrorMessage(err, 'No se pudieron cargar las reservas'))
      setBookings([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadBookings()
  }, [loadBookings])

  return { bookings, isLoading, error, reload: loadBookings }
}
