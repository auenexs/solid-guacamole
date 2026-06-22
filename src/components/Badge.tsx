import type { ReactNode } from 'react'

type Tone = 'leaf' | 'terra' | 'bark' | 'neutral'

const tones: Record<Tone, string> = {
  leaf: 'bg-leaf-100 text-leaf-800 dark:bg-leaf-700 dark:text-leaf-50',
  terra: 'bg-terra-100 text-terra-800 dark:bg-terra-800/60 dark:text-terra-100',
  bark: 'bg-bark-100 text-bark-700 dark:bg-bark-700 dark:text-bark-50',
  neutral: 'bg-bark-100 text-bark-600 dark:bg-leaf-900/60 dark:text-leaf-200',
}

export function Badge({
  tone = 'leaf',
  children,
  className = '',
}: {
  tone?: Tone
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
