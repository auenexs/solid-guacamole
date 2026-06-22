import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Leaf } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { Button, Field, Input } from '../components/ui'
import { Spinner } from '../components/Spinner'

export default function Login() {
  const { session, signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (session) navigate('/', { replace: true })
  }, [session, navigate])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setInfo(null)
    setBusy(true)
    try {
      if (mode === 'signin') {
        const { error } = await signIn(email.trim(), password)
        if (error) setError(error)
      } else {
        const { error, needsConfirmation } = await signUp(email.trim(), password)
        if (error) setError(error)
        else if (needsConfirmation)
          setInfo('Check your email to confirm your account, then sign in.')
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid min-h-[100dvh] place-items-center bg-cream px-4 py-10 text-bark-800 dark:bg-leaf-900 dark:text-leaf-50">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-leaf-600 text-white shadow-soft">
            <Leaf size={28} />
          </span>
          <h1 className="font-serif text-3xl font-semibold">Verdant</h1>
          <p className="mt-1 text-sm text-bark-500 dark:text-leaf-300">
            A calm home for your indoor plants.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-bark-100 bg-white p-5 shadow-soft dark:border-leaf-800 dark:bg-leaf-800"
        >
          <Field label="Email">
            <Input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </Field>
          <Field
            label="Password"
            hint={mode === 'signup' ? 'At least 6 characters.' : undefined}
          >
            <Input
              type="password"
              autoComplete={
                mode === 'signup' ? 'new-password' : 'current-password'
              }
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </Field>

          {error && (
            <p className="rounded-lg bg-terra-50 px-3 py-2 text-sm text-terra-700 dark:bg-terra-900/30 dark:text-terra-200">
              {error}
            </p>
          )}
          {info && (
            <p className="rounded-lg bg-leaf-50 px-3 py-2 text-sm text-leaf-700 dark:bg-leaf-900/40 dark:text-leaf-200">
              {info}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={busy}>
            {busy && <Spinner size={16} />}
            {mode === 'signin' ? 'Sign in' : 'Create account'}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-bark-500 dark:text-leaf-300">
          {mode === 'signin' ? "New to Verdant?" : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={() => {
              setMode((m) => (m === 'signin' ? 'signup' : 'signin'))
              setError(null)
              setInfo(null)
            }}
            className="font-medium text-leaf-600 underline dark:text-leaf-300"
          >
            {mode === 'signin' ? 'Create an account' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  )
}
