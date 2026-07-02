import { Link } from 'react-router-dom'
import type { Flight } from '../types'
import { formatDateTime } from '../utils/dates'

interface FlightResultsTableProps {
  flights: Flight[]
  isAuthenticated: boolean
  bookingFlightId: number | null
  onBook: (flightId: number) => void
}

export default function FlightResultsTable({
  flights,
  isAuthenticated,
  bookingFlightId,
  onBook,
}: FlightResultsTableProps) {
  if (flights.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
        No se encontraron vuelos con los criterios ingresados.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
          <tr>
            <th className="px-4 py-3 font-medium">Número</th>
            <th className="px-4 py-3 font-medium">Aerolínea</th>
            <th className="px-4 py-3 font-medium">Salida</th>
            <th className="px-4 py-3 font-medium">Llegada</th>
            <th className="px-4 py-3 font-medium">Asientos</th>
            <th className="px-4 py-3 font-medium">Acción</th>
          </tr>
        </thead>
        <tbody>
          {flights.map((flight) => (
            <tr key={flight.id} className="border-b border-slate-100 last:border-0">
              <td className="px-4 py-3 font-medium text-slate-900">{flight.flightNumber}</td>
              <td className="px-4 py-3">{flight.airlineName}</td>
              <td className="px-4 py-3">{formatDateTime(flight.estDepartureTime)}</td>
              <td className="px-4 py-3">{formatDateTime(flight.estArrivalTime)}</td>
              <td className="px-4 py-3">{flight.availableSeats}</td>
              <td className="px-4 py-3">
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={() => onBook(flight.id)}
                    disabled={bookingFlightId === flight.id || flight.availableSeats === 0}
                    className="rounded-md bg-sky-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-sky-700 disabled:opacity-50"
                  >
                    {bookingFlightId === flight.id ? 'Reservando...' : 'Reservar'}
                  </button>
                ) : (
                  <Link to="/login" className="text-xs font-medium text-sky-600 hover:text-sky-700">
                    Inicia sesión para reservar
                  </Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
