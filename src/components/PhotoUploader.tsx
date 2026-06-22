import { useRef, useState, type ChangeEvent } from 'react'
import { Camera } from 'lucide-react'
import { Button } from './ui'
import { Spinner } from './Spinner'

export function PhotoUploader({
  onUpload,
  label = 'Add photo',
  variant = 'secondary',
}: {
  onUpload: (file: File) => Promise<void>
  label?: string
  variant?: 'primary' | 'secondary'
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setError(null)
    setBusy(true)
    try {
      await onUpload(file)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setBusy(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleChange}
      />
      <Button
        type="button"
        variant={variant}
        onClick={() => inputRef.current?.click()}
        disabled={busy}
      >
        {busy ? <Spinner size={16} /> : <Camera size={16} />}
        {busy ? 'Uploading…' : label}
      </Button>
      {error && <p className="mt-1 text-xs text-terra-600">{error}</p>}
    </div>
  )
}
