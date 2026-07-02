import api from './client'
import type {
  Booking,
  Flight,
  FlightSearchParams,
  FlightSearchResponse,
  NewIdResponse,
} from '../types'

export async function searchFlights(params: FlightSearchParams): Promise<FlightSearchResponse> {
  const { data } = await api.get<FlightSearchResponse>('/flights/search', { params })
  return data
}

export async function getFlight(id: number): Promise<Flight> {
  const { data } = await api.get<Flight>(`/flights/${id}`)
  return data
}

export async function bookFlight(flightId: number): Promise<NewIdResponse> {
  const { data } = await api.post<NewIdResponse>('/flights/book', { flightId })
  return data
}

export async function getBooking(id: number): Promise<Booking> {
  const { data } = await api.get<Booking>(`/flights/book/${id}`)
  return data
}
