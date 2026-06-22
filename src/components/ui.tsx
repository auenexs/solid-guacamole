import {
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
  type ReactNode,
} from 'react'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'

const buttonVariants: Record<Variant, string> = {
  primary: 'bg-leaf-600 text-white hover:bg-leaf-700 active:bg-leaf-800',
  secondary:
    'border border-leaf-300 bg-white text-leaf-800 hover:bg-leaf-50 dark:border-leaf-700 dark:bg-leaf-800 dark:text-leaf-50 dark:hover:bg-leaf-700',
  danger: 'bg-terra-600 text-white hover:bg-terra-700',
  ghost:
    'text-leaf-700 hover:bg-leaf-100 dark:text-leaf-100 dark:hover:bg-leaf-800',
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${buttonVariants[variant]} ${className}`}
      {...props}
    />
  )
}

const fieldBase =
  'w-full rounded-xl border border-bark-200 bg-white px-3 py-2.5 text-sm text-bark-800 placeholder-bark-400 outline-none transition focus:border-leaf-500 focus:ring-2 focus:ring-leaf-500/30 disabled:opacity-60 dark:border-leaf-700 dark:bg-leaf-800 dark:text-leaf-50 dark:placeholder-leaf-400'

export function Input({
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`${fieldBase} ${className}`} {...props} />
}

export function Textarea({
  className = '',
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${fieldBase} ${className}`} {...props} />
}

export function Select({
  className = '',
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={`${fieldBase} ${className}`} {...props}>
      {children}
    </select>
  )
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-bark-700 dark:text-leaf-100">
        {label}
      </span>
      {children}
      {hint && (
        <span className="mt-1 block text-xs text-bark-400 dark:text-leaf-400">
          {hint}
        </span>
      )}
    </label>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
  description?: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-3 rounded-xl border border-bark-200 bg-white px-3 py-2.5 text-left transition hover:border-leaf-300 dark:border-leaf-700 dark:bg-leaf-800"
    >
      <span>
        <span className="block text-sm font-medium text-bark-700 dark:text-leaf-50">
          {label}
        </span>
        {description && (
          <span className="block text-xs text-bark-400 dark:text-leaf-400">
            {description}
          </span>
        )}
      </span>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-leaf-600' : 'bg-bark-200 dark:bg-leaf-700'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? 'left-[1.375rem]' : 'left-0.5'
          }`}
        />
      </span>
    </button>
  )
}

export function Section({
  title,
  children,
  action,
}: {
  title: string
  children: ReactNode
  action?: ReactNode
}) {
  return (
    <section className="rounded-2xl border border-bark-100 bg-white p-4 shadow-soft dark:border-leaf-800 dark:bg-leaf-800">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-serif text-base font-semibold text-bark-800 dark:text-leaf-50">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export function Stat({
  icon,
  label,
  value,
}: {
  icon?: ReactNode
  label: string
  value: ReactNode
}) {
  return (
    <div className="rounded-xl bg-leaf-50 px-3 py-2.5 dark:bg-leaf-900/40">
      <div className="flex items-center gap-1.5 text-xs font-medium text-bark-400 dark:text-leaf-300">
        {icon}
        {label}
      </div>
      <div className="mt-0.5 text-sm font-medium text-bark-800 dark:text-leaf-50">
        {value}
      </div>
    </div>
  )
}
