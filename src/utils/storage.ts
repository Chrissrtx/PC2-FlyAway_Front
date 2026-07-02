const TOKEN_KEY = 'token'
const BOOKING_IDS_KEY = 'bookingIds'

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

export function getBookingIds(): number[] {
  const raw = localStorage.getItem(BOOKING_IDS_KEY)
  if (!raw) {
    return []
  }

  try {
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.filter((id): id is number => typeof id === 'number')
  } catch {
    return []
  }
}

export function addBookingId(id: number): void {
  const ids = getBookingIds()
  if (!ids.includes(id)) {
    localStorage.setItem(BOOKING_IDS_KEY, JSON.stringify([...ids, id]))
  }
}
