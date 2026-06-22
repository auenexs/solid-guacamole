export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (isNaN(d.getTime())) return '—'
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/** Today's date as an ISO calendar date (YYYY-MM-DD), suitable for date inputs. */
export function todayISODate(): string {
  const now = new Date()
  const tz = now.getTimezoneOffset() * 60000
  return new Date(now.getTime() - tz).toISOString().slice(0, 10)
}

export type DueStatus = 'none' | 'ok' | 'soon' | 'overdue'

export interface DueInfo {
  status: DueStatus
  label: string
}

/**
 * Computes a friendly watering/feeding status from the last-done date and the
 * cadence in days.
 */
export function careDue(
  lastDoneAt: string | null,
  everyDays: number | null,
  verb = 'Water',
): DueInfo {
  if (!everyDays || everyDays <= 0) return { status: 'none', label: 'No schedule' }
  if (!lastDoneAt) return { status: 'soon', label: `${verb} — not logged yet` }

  const last = new Date(lastDoneAt)
  if (isNaN(last.getTime())) return { status: 'none', label: 'No schedule' }

  const due = new Date(last)
  due.setDate(due.getDate() + everyDays)

  const now = new Date()
  const dueDay = new Date(due.getFullYear(), due.getMonth(), due.getDate())
  const nowDay = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const diff = Math.round((dueDay.getTime() - nowDay.getTime()) / 86400000)

  if (diff < 0)
    return { status: 'overdue', label: `Overdue by ${Math.abs(diff)} day${Math.abs(diff) === 1 ? '' : 's'}` }
  if (diff === 0) return { status: 'soon', label: `${verb} today` }
  if (diff <= 2) return { status: 'soon', label: `${verb} in ${diff} day${diff === 1 ? '' : 's'}` }
  return { status: 'ok', label: `${verb} in ${diff} days` }
}

export function tempRange(min: number | null, max: number | null): string {
  if (min == null && max == null) return '—'
  if (min != null && max != null) return `${min}–${max}°C`
  if (min != null) return `≥ ${min}°C`
  return `≤ ${max}°C`
}
