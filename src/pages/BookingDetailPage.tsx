import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBooking } from '../api/flights'
import Alert from '../components/Alert'
import LoadingSpinner from '../components/LoadingSpinner'
import type { Booking } from '../types'
import { formatDateTime } from '../utils/dates'
import { getErrorMessage } from '../utils/errors'

export default function BookingDetailPage() {
  const { id } = useParams()
  const [booking, setBooking] = useState<Booking | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const bookingId = Number(id)
    if (!id || Number.isNaN(bookingId)) {
      setError('ID de reserva inválido')
      setIsLoading(false)
      return
    }

    void (async () => {
      setIsLoading(true)
      setError('')
      try {
        const data = await getBooking(bookingId)
        setBooking(data)
      } catch (err) {
        setError(getErrorMessage(err, 'No se pudo cargar la reserva'))
      } finally {
        setIsLoading(false)
      }
    })()
  }, [id])

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner />
      </div>
    )
  }

  if (error || !booking) {
    return (
      <div className="space-y-4">
        <Alert variant="error" message={error || 'Reserva no encontrada'} />
        <Link to="/bookings" className="text-sm font-medium text-sky-600 hover:text-sky-700">
          Volver a mis reservas
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Detalle de reserva #{booking.id}</h1>
        <p className="mt-1 text-sm text-slate-600">
          Información completa de tu reserva.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-slate-500">Número de vuelo</dt>
            <dd className="font-medium text-slate-900">{booking.flightNumber}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Fecha de reserva</dt>
            <dd className="font-medium text-slate-900">{formatDateTime(booking.bookingDate)}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Salida</dt>
            <dd className="font-medium text-slate-900">{formatDateTime(booking.estDepartureTime)}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Llegada</dt>
            <dd className="font-medium text-slate-900">{formatDateTime(booking.estArrivalTime)}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Pasajero</dt>
            <dd className="font-medium text-slate-900">
              {booking.customerFirstName} {booking.customerLastName}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">ID de vuelo</dt>
            <dd className="font-medium text-slate-900">{booking.flightId}</dd>
          </div>
        </dl>
      </div>

      <Link to="/bookings" className="text-sm font-medium text-sky-600 hover:text-sky-700">
        Volver a mis reservas
      </Link>
    </div>
  )
}
