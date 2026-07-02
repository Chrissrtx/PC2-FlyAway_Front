import { Link } from 'react-router-dom'
import Alert from '../components/Alert'
import LoadingSpinner from '../components/LoadingSpinner'
import { useBookings } from '../hooks/useBookings'
import { formatDateTime } from '../utils/dates'

export default function MyBookingsPage() {
  const { bookings, isLoading, error } = useBookings()

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Mis reservas</h1>
        <p className="mt-1 text-sm text-slate-600">
          Reservas guardadas en tu navegador.
        </p>
      </div>

      {error && <Alert variant="error" message={error} />}

      {bookings.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          Aún no tienes reservas.{' '}
          <Link to="/" className="font-medium text-sky-600 hover:text-sky-700">
            Buscar vuelos
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
              <tr>
                <th className="px-4 py-3 font-medium">ID</th>
                <th className="px-4 py-3 font-medium">Número de vuelo</th>
                <th className="px-4 py-3 font-medium">Aerolínea</th>
                <th className="px-4 py-3 font-medium">Fecha de salida</th>
                <th className="px-4 py-3 font-medium">Detalle</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-3">{booking.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">{booking.flightNumber}</td>
                  <td className="px-4 py-3">{booking.airlineName}</td>
                  <td className="px-4 py-3">{formatDateTime(booking.estDepartureTime)}</td>
                  <td className="px-4 py-3">
                    <Link
                      to={`/bookings/${booking.id}`}
                      className="font-medium text-sky-600 hover:text-sky-700"
                    >
                      Ver detalle
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
