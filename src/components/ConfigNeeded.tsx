import { Leaf } from 'lucide-react'

const codeClass =
  'rounded bg-bark-100 px-1.5 py-0.5 font-mono text-[0.8em] text-bark-700 dark:bg-leaf-900/70 dark:text-leaf-100'

export default function ConfigNeeded() {
  return (
    <div className="min-h-[100dvh] bg-cream px-4 py-10 text-bark-800 dark:bg-leaf-900 dark:text-leaf-50">
      <div className="mx-auto max-w-xl">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-leaf-600 text-white">
            <Leaf size={22} />
          </span>
          <div>
            <h1 className="font-serif text-2xl font-semibold">Verdant</h1>
            <p className="text-sm text-bark-500 dark:text-leaf-300">
              One quick step before your garden grows.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-bark-100 bg-white p-5 shadow-soft dark:border-leaf-800 dark:bg-leaf-800">
          <h2 className="font-serif text-lg font-semibold">
            Connect your cloud database
          </h2>
          <p className="mt-1 text-sm text-bark-500 dark:text-leaf-300">
            Verdant keeps your plants, photos and history in your own free
            Supabase project so they sync across every device you sign in on.
          </p>

          <ol className="mt-4 space-y-3 text-sm text-bark-700 dark:text-leaf-100">
            <li>
              <span className="font-medium">1.</span> Create a free project at{' '}
              <a
                href="https://supabase.com"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-leaf-600 underline"
              >
                supabase.com
              </a>
              .
            </li>
            <li>
              <span className="font-medium">2.</span> Open the project's{' '}
              <span className="font-medium">SQL Editor</span> and run the
              contents of <code className={codeClass}>supabase/schema.sql</code>{' '}
              (creates the tables, security rules and photo storage).
            </li>
            <li>
              <span className="font-medium">3.</span> In{' '}
              <span className="font-medium">Project Settings → API</span>, copy
              your <span className="font-medium">Project URL</span> and{' '}
              <span className="font-medium">anon public</span> key.
            </li>
            <li>
              <span className="font-medium">4.</span> Create a file named{' '}
              <code className={codeClass}>.env</code> in the project root:
              <pre className="mt-2 overflow-x-auto rounded-xl bg-bark-900 p-3 text-xs text-leaf-100 dark:bg-leaf-900/80">
                {`VITE_SUPABASE_URL=https://your-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key`}
              </pre>
            </li>
            <li>
              <span className="font-medium">5.</span> Restart the dev server (
              <code className={codeClass}>npm run dev</code>) and refresh.
            </li>
          </ol>
        </div>

        <p className="mt-4 text-center text-xs text-bark-400 dark:text-leaf-400">
          Full instructions are in the project <code className={codeClass}>README.md</code>.
        </p>
      </div>
    </div>
  )
}
