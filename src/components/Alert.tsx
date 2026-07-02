type AlertVariant = 'success' | 'error' | 'info'

interface AlertProps {
  variant: AlertVariant
  message: string
}

const variantClasses: Record<AlertVariant, string> = {
  success: 'border-green-200 bg-green-50 text-green-800',
  error: 'border-red-200 bg-red-50 text-red-800',
  info: 'border-sky-200 bg-sky-50 text-sky-800',
}

export default function Alert({ variant, message }: AlertProps) {
  if (!message) {
    return null
  }

  return (
    <div className={`rounded-lg border px-4 py-3 text-sm ${variantClasses[variant]}`}>
      {message}
    </div>
  )
}
