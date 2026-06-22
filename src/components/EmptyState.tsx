import type { ReactNode } from 'react'

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-bark-200 bg-white/60 px-6 py-12 text-center dark:border-leaf-700 dark:bg-leaf-800/40">
      <div className="mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-leaf-100 text-leaf-600 dark:bg-leaf-700 dark:text-leaf-100">
        {icon}
      </div>
      <h3 className="font-serif text-lg font-semibold text-bark-800 dark:text-leaf-50">
        {title}
      </h3>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-bark-500 dark:text-leaf-300">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
