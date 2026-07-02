export function toIso8601(value: string): string | undefined {
  if (!value.trim()) {
    return undefined
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return undefined
  }

  return date.toISOString()
}

export function formatDateTime(value: string): string {
  return new Date(value).toLocaleString()
}
