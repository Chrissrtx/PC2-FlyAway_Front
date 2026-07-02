import { useState, type FormEvent } from 'react'
import { toIso8601 } from '../utils/dates'

export interface FlightSearchFormValues {
  flightNumber: string
  airlineName: string
  estDepartureTimeFrom: string
  estDepartureTimeTo: string
}

interface FlightSearchFormProps {
  onSearch: (values: {
    flightNumber?: string
    airlineName?: string
    estDepartureTimeFrom?: string
    estDepartureTimeTo?: string
  }) => void
  isSearching: boolean
}

const initialValues: FlightSearchFormValues = {
  flightNumber: '',
  airlineName: '',
  estDepartureTimeFrom: '',
  estDepartureTimeTo: '',
}

export default function FlightSearchForm({ onSearch, isSearching }: FlightSearchFormProps) {
  const [values, setValues] = useState<FlightSearchFormValues>(initialValues)
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const flightNumber = values.flightNumber.trim()
    const airlineName = values.airlineName.trim()
    const estDepartureTimeFrom = toIso8601(values.estDepartureTimeFrom)
    const estDepartureTimeTo = toIso8601(values.estDepartureTimeTo)

    if (!flightNumber && !airlineName && !estDepartureTimeFrom && !estDepartureTimeTo) {
      setError('Ingresa al menos un criterio de búsqueda')
      return
    }

    onSearch({
      ...(flightNumber ? { flightNumber } : {}),
      ...(airlineName ? { airlineName } : {}),
      ...(estDepartureTimeFrom ? { estDepartureTimeFrom } : {}),
      ...(estDepartureTimeTo ? { estDepartureTimeTo } : {}),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Buscar vuelos</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="flightNumber" className="mb-1 block text-sm font-medium text-slate-700">
            Número de vuelo
          </label>
          <input
            id="flightNumber"
            type="text"
            value={values.flightNumber}
            onChange={(event) => setValues((prev) => ({ ...prev, flightNumber: event.target.value }))}
            placeholder="LA123"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </div>

        <div>
          <label htmlFor="airlineName" className="mb-1 block text-sm font-medium text-slate-700">
            Aerolínea
          </label>
          <input
            id="airlineName"
            type="text"
            value={values.airlineName}
            onChange={(event) => setValues((prev) => ({ ...prev, airlineName: event.target.value }))}
            placeholder="LATAM"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </div>

        <div>
          <label htmlFor="estDepartureTimeFrom" className="mb-1 block text-sm font-medium text-slate-700">
            Salida desde
          </label>
          <input
            id="estDepartureTimeFrom"
            type="datetime-local"
            value={values.estDepartureTimeFrom}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, estDepartureTimeFrom: event.target.value }))
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </div>

        <div>
          <label htmlFor="estDepartureTimeTo" className="mb-1 block text-sm font-medium text-slate-700">
            Salida hasta
          </label>
          <input
            id="estDepartureTimeTo"
            type="datetime-local"
            value={values.estDepartureTimeTo}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, estDepartureTimeTo: event.target.value }))
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={isSearching}
        className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
      >
        {isSearching ? 'Buscando...' : 'Buscar'}
      </button>
    </form>
  )
}
