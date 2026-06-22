import { Loader2 } from 'lucide-react'

export function Spinner({
  size = 18,
  className = '',
}: {
  size?: number
  className?: string
}) {
  return <Loader2 size={size} className={`animate-spin ${className}`} />
}

export function FullPageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <Spinner size={28} className="text-leaf-600" />
    </div>
  )
}
