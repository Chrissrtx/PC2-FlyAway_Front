import { useState } from 'react'
import { Link } from 'react-router-dom'
import { bookFlight, searchFlights } from '../api/flights'
import Alert from '../components/Alert'
import FlightResultsTable from '../components/FlightResultsTable'
import FlightSearchForm from '../components/FlightSearchForm'
import LoadingSpinner from '../components/LoadingSpinner'
import { useAuth } from '../hooks/useAuth'
import type { Flight, FlightSearchParams } from '../types'
import { getErrorMessage } from '../utils/errors'
import { addBookingId } from '../utils/storage'

export default function SearchPage() {
  const { isAuthenticated } = useAuth()
  const [flights, setFlights] = useState<Flight[]>([])
  const [hasSearched, setHasSearched] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [bookingFlightId, setBookingFlightId] = useState<number | null>(null)
  const [searchError, setSearchError] = useState('')
  const [bookingMessage, setBookingMessage] = useState('')
  const [bookingError, setBookingError] = useState('')
  const [lastBookingId, setLastBookingId] = useState<number | null>(null)

  const handleSearch = async (params: FlightSearchParams) => {
    setIsSearching(true)
    setSearchError('')
    setBookingMessage('')
    setBookingError('')
    setLastBookingId(null)

    try {
      const response = await searchFlights(params)
      setFlights(response.items)
      setHasSearched(true)
    } catch (err) {
      setSearchError(getErrorMessage(err, 'No se pudo realizar la búsqueda'))
      setFlights([])
      setHasSearched(true)
    } finally {
      setIsSearching(false)
    }
  }

  const handleBook = async (flightId: number) => {
    setBookingFlightId(flightId)
    setBookingMessage('')
    setBookingError('')
    setLastBookingId(null)

    try {
      const { id } = await bookFlight(flightId)
      addBookingId(id)
      setLastBookingId(id)
      setBookingMessage(`Reserva exitosa. ID de reserva: ${id}`)
      setFlights((prev) =>
        prev.map((flight) =>
          flight.id === flightId
            ? { ...flight, availableSeats: Math.max(0, flight.availableSeats - 1) }
            : flight,
        ),
      )
    } catch (err) {
      setBookingError(getErrorMessage(err, 'No se pudo completar la reserva'))
    } finally {
      setBookingFlightId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Búsqueda de vuelos</h1>
        <p className="mt-1 text-sm text-slate-600">
          Encuentra vuelos por número, aerolínea o rango de fechas de salida.
        </p>
      </div>

      <FlightSearchForm onSearch={handleSearch} isSearching={isSearching} />

      {searchError && <Alert variant="error" message={searchError} />}
      {bookingMessage && <Alert variant="success" message={bookingMessage} />}
      {bookingError && <Alert variant="error" message={bookingError} />}

      {lastBookingId && (
        <p className="text-sm text-slate-600">
          <Link
            to={`/bookings/${lastBookingId}`}
            className="font-medium text-sky-600 hover:text-sky-700"
          >
            Ver detalle de la reserva
          </Link>
        </p>
      )}

      {isSearching ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner />
        </div>
      ) : hasSearched ? (
        <FlightResultsTable
          flights={flights}
          isAuthenticated={isAuthenticated}
          bookingFlightId={bookingFlightId}
          onBook={handleBook}
        />
      ) : null}
    </div>
  )
}
