export default function LoadingSpinner() {
  return (
    <div
      className="h-8 w-8 animate-spin rounded-full border-4 border-sky-200 border-t-sky-600"
      role="status"
      aria-label="Cargando"
    />
  )
}
